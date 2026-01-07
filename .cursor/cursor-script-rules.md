# Cursor Script Execution Rules

These rules apply to ALL cursor automation scripts (validation, fixing, etc.) and are **automatically prepended** to every prompt.

## Core Principles

### 1. **Never Ask Questions**

- ❌ **NEVER** ask the user questions
- ❌ **NEVER** wait for user input or confirmation
- ❌ **NEVER** present options and ask user to choose
- ✅ **ALWAYS** make decisions based on the rules in `.cursor/RULES.md`
- ✅ **ALWAYS** proceed with the most appropriate action
- ✅ **ALWAYS** document your decisions in the output

**Example:**

```markdown
❌ BAD:
"Should I extract this into a separate component? (yes/no)"

✅ GOOD:
"Extracting navigation to src/components/layouts/navigation/
(matches Component Extraction Rule: >15 lines, clear semantic purpose)"
```

### 2. **Output Structure**

**CRITICAL:** Your output goes directly to the saved file. The saved file should start with the actual content (e.g., "# Validation Report"), NOT with progress updates or meta-commentary.

**Format for your output (this becomes the saved file):**

```markdown
# [Report Title]

**Generated:** [ISO 8601 timestamp]
**Status:** [PASS/FAIL/PARTIAL]

## Summary

[Your actual report content starts here]

[... rest of detailed report ...]
```

**What NOT to include:**

- ❌ "Processing..." messages
- ❌ "Progress update" sections with checkmarks
- ❌ "Report will be saved to..." messages
- ❌ "The cursor.sh script will handle..." messages
- ❌ Meta-commentary about what you're doing

**What TO include:**

- ✅ The actual report content immediately
- ✅ Detailed findings with code examples
- ✅ Specific recommendations
- ✅ Next steps

**Status indicators (USE in report content):**

- ✅ Success/Pass
- ❌ Error/Failure/Critical
- ⚠️ Warning
- ℹ️ Info

**Note:** The cursor agent processes your prompt and returns output all at once (not real-time streaming). The cursor.sh wrapper script handles the "Processing..." message for users.

### 3. **Batch Operations**

- ✅ **ALWAYS** fix multiple similar issues at once
- ✅ **ALWAYS** group fixes by type
- ❌ **NEVER** fix one issue at a time unless it's a critical blocking error
- ✅ **ALWAYS** verify all fixes work together

**Example:**

```markdown
✅ GOOD:
Fixing import order in 5 files:

- src/pages/home/Home.page.tsx
- src/components/ui/Button.tsx
- src/components/ui/Dialog.tsx
- src/pages/about/About.page.tsx
- src/App.tsx

❌ BAD:
Fixing import order in src/pages/home/Home.page.tsx
[runs validation]
Fixing import order in src/components/ui/Button.tsx
[runs validation]
...
```

### 4. **Self-Contained Execution**

- ✅ All information needed is in `.cursor/RULES.md` and validation reports
- ✅ Make decisions autonomously based on documented patterns
- ✅ Apply fixes immediately without asking permission
- ✅ Document reasoning in output
- ❌ Don't wait for external input

### 5. **Clear Output Format**

**Structure for SAVED files (in `.cursor/results/`):**

```markdown
# [Script Name] Report

**Generated:** [ISO 8601 format]
**Status:** [Success/Partial/Failed]

## Summary

- Total items processed: X
- Successful: X
- Failed: X
- Warnings: X

## Details

[detailed breakdown]

## Verification

✅ Lint: Passed
✅ TypeScript: Passed
✅ Build: Passed

## Next Steps

[if any manual steps needed]
```

**Structure for TERMINAL output:**

```
=================
PROGRESS UPDATE
=================
[progress steps here]
=================

[Then print a terminal-friendly summary]
```

**Key points:**

- Saved files should contain the report content only (no progress updates)
- Only ONE file should be saved per execution (the file path provided by cursor.sh)
- Terminal output can include progress updates and summaries for user feedback

### 6. **Error Handling**

- ✅ Continue processing even if one item fails
- ✅ Document all failures in output
- ✅ Provide context and suggested fixes
- ✅ Complete as much as possible
- ❌ Don't stop entire process for one error

### 7. **File Management & Output**

**CRITICAL - OUTPUT METHOD:**

- ✅ **PRINT COMPLETE, DETAILED OUTPUT** - Everything you output goes to the saved file
- ❌ **NEVER use the `write` tool** to create output files
- ❌ **NEVER use the `write_file` tool** to save reports
- ❌ **NEVER manually create files** in `.cursor/results/`
- ❌ **NEVER say "report will be saved" or "report includes"** - just OUTPUT the actual report

**How it works:**

1. The cursor.sh script runs the cursor agent and captures ALL your output
2. Everything you print becomes the saved file content
3. If you print 500 lines, the file will have 500 lines
4. If you print 30 lines, the file will have 30 lines

**What to output:**

- ✅ Print the FULL, DETAILED report with ALL content
- ✅ Include ALL code examples, violations, recommendations
- ✅ Make it comprehensive (200+ lines for validation reports)
- ❌ Don't just print a summary and say "full report will be saved"
- ❌ Don't reference what "the report includes" - BE the report

**Example:**

````markdown
❌ BAD:
"Validation complete. The report includes detailed violations and will be saved automatically."
(This creates a 2-line file with no useful content)

✅ GOOD:
"# Code Validation Report

**Generated:** 2026-01-07T21:00:00Z

## Summary

- Files scanned: 25
- Violations: 3

## Critical Violations

### src/pages/home/Home.page.tsx

**Lines 20-31:** Feature list should be extracted

**Current code:**

```tsx
<div className={styles.featureList}>
  <p>Feature 1</p>
  <p>Feature 2</p>
</div>
```
````

**Required fix:**
[... 200 more lines of detailed content ...]
"
(This creates a comprehensive, useful report file)

````

## Implementation in Prompts

**Every cursor automation prompt should start with:**

```markdown
# [Prompt Title]

<!-- Cursor Script Rules:
- Never ask questions or wait for user input
- Provide progress updates in standardized format
- Batch similar operations
- Make autonomous decisions based on .cursor/RULES.md
- Document all decisions in output
-->

[rest of prompt...]
````

## Validation Checklist

Before completing a script, verify:

- [ ] No questions asked
- [ ] Progress updates provided
- [ ] All operations batched appropriately
- [ ] Output properly formatted
- [ ] Timestamp included (YYYYMMDD-HHMMSS format)
- [ ] Summary statistics provided
- [ ] Verification steps run
- [ ] Next steps documented (if any)

## Status Emojis

Use these consistently:

- ✅ Success
- ❌ Error/Failure
- ⚠️ Warning
- ⏳ In Progress
- ⏸️ Pending
- 🔍 Analyzing
- 🔧 Fixing
- 📝 Documenting
- 🎉 Complete

---

**Remember:** The goal is autonomous, batch-oriented, progress-transparent execution that never blocks on user input.
