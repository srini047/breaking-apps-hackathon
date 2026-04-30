# Passmark: AI-Powered Regression Testing

Break-proof your site with intelligent visual regression testing powered by AI. This project demonstrates AI-driven regression testing for the Haystack documentation using [Passmark](https://passmark.dev).

## Overview

This repository showcases **Passmark**, an AI-powered regression testing tool that combines visual testing with intelligent step execution. Instead of brittle pixel-perfect assertions, Passmark uses AI to understand page semantics and validate that your application works as intended.

**Learn more:** [Break-Proof Your Site with Passmark AI-Powered Regression Testing](https://srinikethj.hashnode.dev/break-proof-your-site-with-passmark-ai-powered-regression-testing)

## What is Passmark?

Passmark empowers QA teams to write resilient regression tests that:
- 🤖 Use AI to understand page semantics, not just pixel values
- 🎯 Automatically detect UI changes that matter
- ⚡ Reduce test maintenance overhead
- 🔍 Provide intelligent assertions for complex user flows

## Quick Start

### Prerequisites
- Node.js 18+
- An API key for your LLM provider (OpenRouter (used for the blog), Anthropic)

### Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file:
   ```
   OPENROUTER_API_KEY=your_api_key_here
   ```

3. **Run tests:**
   ```bash
   npx playwright test
   ```

### Test Results

View detailed test reports:
```bash
npx playwright show-report
```

## How It Works

The test suite validates the Haystack documentation pages by:
1. Loading pages and verifying structural integrity
2. Using AI to verify content correctness and user flows
3. Detecting regressions intelligently without hardcoded pixel comparisons
4. Generating actionable reports for failures

## Technology Stack

- **Playwright**: Cross-browser testing framework
- **Passmark**: AI-powered regression testing
- **Google Gemini 2.5 Flash**: LLM for semantic understanding
- **OpenRouter**: LLM gateway for API access
