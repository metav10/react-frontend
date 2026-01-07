#!/bin/bash
# Cursor agent wrapper script
# Usage: ./scripts/cursor.sh <prompt-file> [output-name]

if [ $# -eq 0 ]; then
  echo "Usage: $0 <prompt-file> [output-name]"
  echo "Example: $0 .cursor/prompts/validate-code.md validation"
  exit 1
fi

PROMPT_FILE="$1"
OUTPUT_NAME="${2:-$(basename "$PROMPT_FILE" .md)}"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
RESULTS_DIR=".cursor/results"
OUTPUT_FILE="$RESULTS_DIR/${TIMESTAMP}-${OUTPUT_NAME}.md"
RULES_FILE=".cursor/cursor-script-rules.md"

# Create results directory if it doesn't exist
mkdir -p "$RESULTS_DIR"

# Keep previous report as *.prev.md (maximum 1 previous + 1 current)
if [[ "$OUTPUT_NAME" == *"validation"* ]]; then
  # Handle validation files
  # 1. Delete any existing .prev.md file
  find "$RESULTS_DIR" -name "*-validation.prev.md" -type f -delete 2>/dev/null
  
  # 2. Find the most recent validation file and rename it to .prev.md
  LATEST_VALIDATION=$(find "$RESULTS_DIR" -name "*-validation.md" -type f -print0 2>/dev/null | xargs -0 ls -t 2>/dev/null | head -1)
  if [ -n "$LATEST_VALIDATION" ]; then
    # Rename it to .prev.md (keep the original timestamp in filename)
    PREV_NAME="${LATEST_VALIDATION%.md}.prev.md"
    mv "$LATEST_VALIDATION" "$PREV_NAME" 2>/dev/null
  fi
elif [[ "$OUTPUT_NAME" == *"fix"* ]]; then
  # Handle fix files
  # 1. Delete any existing .prev.md file
  find "$RESULTS_DIR" -name "*-fix.prev.md" -type f -delete 2>/dev/null
  
  # 2. Find the most recent fix file and rename it to .prev.md
  LATEST_FIX=$(find "$RESULTS_DIR" -name "*-fix.md" -type f -print0 2>/dev/null | xargs -0 ls -t 2>/dev/null | head -1)
  if [ -n "$LATEST_FIX" ]; then
    # Rename it to .prev.md (keep the original timestamp in filename)
    PREV_NAME="${LATEST_FIX%.md}.prev.md"
    mv "$LATEST_FIX" "$PREV_NAME" 2>/dev/null
  fi
fi

if [ ! -f "$PROMPT_FILE" ]; then
  echo "Error: File '$PROMPT_FILE' not found"
  exit 1
fi

if [ ! -f "$RULES_FILE" ]; then
  echo "Error: Cursor script rules file not found: $RULES_FILE"
  exit 1
fi

echo "🚀 Running cursor agent with prompt: $PROMPT_FILE"
echo "📋 Prepending cursor-script-rules.md to ensure compliance"
echo "💾 Results will be saved to: $OUTPUT_FILE"
echo ""

# Create combined prompt: rules + actual prompt
COMBINED_PROMPT=$(mktemp)
TEMP_OUTPUT=$(mktemp)
trap "rm -f $COMBINED_PROMPT $TEMP_OUTPUT" EXIT

# Prepend rules file to the prompt
cat "$RULES_FILE" > "$COMBINED_PROMPT"
echo -e "\n\n---\n\n" >> "$COMBINED_PROMPT"
cat "$PROMPT_FILE" >> "$COMBINED_PROMPT"

# Show progress indicator while processing
echo -n "⏳ Processing with AI"

# Run cursor agent in background, saving output to temp file
cursor agent -p --force --approve-mcps --workspace . - < "$COMBINED_PROMPT" > "$TEMP_OUTPUT" 2>&1 &
AGENT_PID=$!

# Show progress dots while waiting
while kill -0 $AGENT_PID 2>/dev/null; do
  echo -n "."
  sleep 2
done

# Wait for process to complete
wait $AGENT_PID
AGENT_EXIT_CODE=$?

echo ""  # New line after dots
echo "---"
echo ""

# Display the output
cat "$TEMP_OUTPUT"

# Save to output file
cp "$TEMP_OUTPUT" "$OUTPUT_FILE"

echo ""
echo "---"

if [ $AGENT_EXIT_CODE -eq 0 ]; then
  echo "✅ Results saved to: $OUTPUT_FILE"
else
  echo "❌ Process failed with exit code: $AGENT_EXIT_CODE"
  echo "⚠️  Partial results may be saved to: $OUTPUT_FILE"
  exit $AGENT_EXIT_CODE
fi

