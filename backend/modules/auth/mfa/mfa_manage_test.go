package mfa

import (
	"context"
	"strings"
	"testing"
	"time"

	"github.com/duanxldragon/pantheon-base/backend/pkg/testmysql"
)

func TestMFASelfServiceLifecycleAndRecoveryCodes(t *testing.T) {
	db := testmysql.Open(t)
	if err := db.AutoMigrate(&SystemAuthFactor{}, &SystemAuthMFAChallenge{}, &SystemAuthMFARecoveryCode{}); err != nil {
		t.Fatalf("auto migrate mfa tables: %v", err)
	}

	svc := NewService(db, nil, nil, nil)
	ctx := context.Background()
	const userID uint64 = 42

	status, err := svc.GetStatus(ctx, userID)
	if err != nil || status.Enabled {
		t.Fatalf("expected disabled initial status, got %+v err=%v", status, err)
	}

	setup, err := svc.BeginSelfSetup(ctx, userID, "alice")
	if err != nil {
		t.Fatalf("begin setup: %v", err)
	}
	if setup.Secret == "" || !strings.HasPrefix(setup.OtpauthURL, "otpauth://totp/") {
		t.Fatalf("unexpected setup payload: %+v", setup)
	}

	// Reject wrong code before enabling.
	if _, err := svc.ConfirmSelfEnable(ctx, userID, "000000"); err == nil {
		t.Fatal("expected invalid TOTP code to fail ConfirmSelfEnable")
	}

	validCode := generateTOTPCode(setup.Secret, time.Now().Unix()/totpPeriod)
	enableResp, err := svc.ConfirmSelfEnable(ctx, userID, validCode)
	if err != nil {
		t.Fatalf("confirm enable: %v", err)
	}
	if !enableResp.Enabled || len(enableResp.RecoveryCodes) != recoveryCodeCount {
		t.Fatalf("expected %d recovery codes, got %+v", recoveryCodeCount, enableResp)
	}

	status, err = svc.GetStatus(ctx, userID)
	if err != nil || !status.Enabled || status.RecoveryCodesRemaining != recoveryCodeCount {
		t.Fatalf("unexpected enabled status: %+v err=%v", status, err)
	}

	// Recovery code works once and cannot be reused.
	firstCode := enableResp.RecoveryCodes[0]
	consumed, err := svc.consumeRecoveryCode(ctx, userID, strings.ToLower(strings.ReplaceAll(firstCode, "-", "")), time.Now())
	if err != nil || !consumed {
		t.Fatalf("expected recovery code to be consumed, consumed=%v err=%v", consumed, err)
	}
	consumedAgain, err := svc.consumeRecoveryCode(ctx, userID, firstCode, time.Now())
	if err != nil || consumedAgain {
		t.Fatalf("expected recovery code replay to fail, consumed=%v err=%v", consumedAgain, err)
	}

	// Regenerating replaces remaining codes back to full count.
	regenerated, err := svc.RegenerateRecoveryCodes(ctx, userID)
	if err != nil || len(regenerated) != recoveryCodeCount {
		t.Fatalf("regenerate recovery codes failed: len=%d err=%v", len(regenerated), err)
	}

	// Disable using a valid recovery code.
	if err := svc.DisableSelf(ctx, userID, regenerated[0]); err != nil {
		t.Fatalf("disable self with recovery code: %v", err)
	}
	status, err = svc.GetStatus(ctx, userID)
	if err != nil || status.Enabled || status.RecoveryCodesRemaining != 0 {
		t.Fatalf("expected disabled status after DisableSelf, got %+v err=%v", status, err)
	}
}

func TestMFAChallengeAttemptLockout(t *testing.T) {
	challengeID := "challenge-lockout-test"
	clearChallengeFailures(challengeID)
	defer clearChallengeFailures(challengeID)

	for i := 1; i < maxChallengeAttempts; i++ {
		if locked := recordChallengeFailure(challengeID); locked {
			t.Fatalf("should not lock on attempt %d/%d", i, maxChallengeAttempts)
		}
	}
	if locked := recordChallengeFailure(challengeID); !locked {
		t.Fatalf("expected lockout on attempt %d", maxChallengeAttempts)
	}
}
