#!/usr/bin/env node
// magpie-workbuddy — what the sync did, and the two things it cannot fix itself.
//
//   magpie-workbuddy status    what the last sync did (the file magpie reads too)
//   magpie-workbuddy models    the entries in models.json this plugin made
//   magpie-workbuddy sync      sync once now, instead of waiting for the next tick
//   magpie-workbuddy restore   take this plugin's entries back out of models.json
import fs from 'node:fs'
import { restoreOnce, syncOnce, workbuddyPaths } from './src/sync.mjs'

const command = process.argv[2] || 'status'
const paths = workbuddyPaths()

switch (command) {
  case 'status': {
    print('status', readText(paths.status) ?? { state: 'never synced', paths })
    break
  }
  case 'models': {
    const entries = readModels()
    print('models', {
      file: paths.models,
      ours: entries.filter(entry => entry && entry.vendor === 'Custom').map(entry => ({ id: entry.id, name: entry.name })),
      count: entries.length,
    })
    break
  }
  case 'sync': {
    print('sync', syncOnce({ paths }))
    break
  }
  case 'restore': {
    print('restore', restoreOnce({ paths }))
    break
  }
  default: {
    console.error('Usage: magpie-workbuddy status|models|sync|restore')
    process.exitCode = 1
  }
}

function readText(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

function readModels() {
  const doc = readText(paths.models)
  if (Array.isArray(doc)) return doc
  if (Array.isArray(doc?.models)) return doc.models
  return []
}

function print(label, value) {
  console.log(`${label}:`)
  console.log(JSON.stringify(value, null, 2))
}