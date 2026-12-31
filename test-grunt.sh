#!/bin/bash

REPORT=$(mktemp) || exit 1
trap 'rm -f "$REPORT"' EXIT

STR=$(grunt --outFile="$REPORT") || {
	echo "$STR"
	exit 1
}
SUB='test-template.cfm'

if [[ "$STR" != *"$SUB"* ]]; then
	echo "[GRUNT] test failed - '$SUB' not found in '$STR'"
	exit 1
fi

if ! grep -Fq '<checkstyle' "$REPORT" || ! grep -Fq "$SUB" "$REPORT"; then
	echo "[GRUNT] test failed - missing Checkstyle report for '$SUB'"
	exit 1
fi

echo "[GRUNT] test passed - '$SUB' found in console and Checkstyle output"
