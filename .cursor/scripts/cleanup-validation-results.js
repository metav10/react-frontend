#!/usr/bin/env node
/**
 * Cleanup validation results and create summary
 * 
 * This script:
 * 1. Finds all validation result files
 * 2. Creates a summary of the latest validation
 * 3. Removes old iteration files
 * 4. Keeps only the summary file
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const RESULTS_DIR = path.join(__dirname, '../results')

// Generate timestamped summary file name
function getTimestampedSummaryFileName() {
  const now = new Date()
  const timestamp = now.toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-')
  return `${timestamp}-validation-fix-summery.md`
}

const SUMMARY_FILE = path.join(RESULTS_DIR, getTimestampedSummaryFileName())

function cleanupValidationResults() {
  if (!fs.existsSync(RESULTS_DIR)) {
    console.log('No results directory found')
    return
  }

  // Get all markdown files (excluding .gitkeep)
  const allFiles = fs.readdirSync(RESULTS_DIR)
    .filter(f => f.endsWith('.md'))
    .sort()
    .reverse() // Most recent first

  // Separate validation/fix files from summary files
  const validationFiles = allFiles.filter(f => !f.includes('summery'))
  const summaryFiles = allFiles.filter(f => f.includes('summery'))

  if (validationFiles.length === 0) {
    console.log('No validation result files found')
    return
  }

  // Read the latest validation result
  const latestFile = validationFiles[0]
  const latestContent = fs.readFileSync(path.join(RESULTS_DIR, latestFile), 'utf-8')

  // Create summary
  const summary = `# Validation Summary

**Last validation:** ${new Date().toISOString()}
**Latest result file:** ${latestFile}

${latestContent}

---

## History

This summary represents the most recent validation. Previous iteration files have been cleaned up.

**Total iterations completed:** ${validationFiles.length}
**Files cleaned up:** ${validationFiles.length - 1}
`

  // Remove old validation/fix files (keep only the latest one)
  const oldValidationFiles = validationFiles.slice(1)
  oldValidationFiles.forEach(file => {
    fs.unlinkSync(path.join(RESULTS_DIR, file))
    console.log(`🗑️  Removed old result: ${file}`)
  })

  // Remove ALL old summary files (before creating the new one)
  summaryFiles.forEach(file => {
    fs.unlinkSync(path.join(RESULTS_DIR, file))
    console.log(`🗑️  Removed old summary: ${file}`)
  })

  // Write new summary (after removing old ones)
  fs.writeFileSync(SUMMARY_FILE, summary, 'utf-8')
  console.log(`✅ Created new summary: ${path.basename(SUMMARY_FILE)}`)

  const totalRemoved = oldValidationFiles.length + summaryFiles.length

  console.log(`\n✅ Cleanup complete!`)
  console.log(`   New summary: ${path.basename(SUMMARY_FILE)}`)
  console.log(`   Latest result: ${latestFile}`)
  console.log(`   Removed ${totalRemoved} old file(s)`)
}

cleanupValidationResults()
