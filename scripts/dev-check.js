/**
 * BrainFuel Dev Launcher & Check System
 * Cross-platform automated developer workspace initializer
 */

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');
const net = require('net');
const http = require('http');

// Root directory definition (brainfuel folder)
const rootDir = path.resolve(__dirname, '..');

// Terminal ANSI styling
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  underline: '\x1b[4m',
  
  // Custom modern palette
  purple: '\x1b[38;2;147;112;219m',
  violet: '\x1b[38;2;138;43;226m',
  cyan: '\x1b[38;2;0;255;255m',
  teal: '\x1b[38;2;0;128;128m',
  green: '\x1b[38;2;50;205;50m',
  orange: '\x1b[38;2;255;165;0m',
  red: '\x1b[38;2;220;20;60m',
  gray: '\x1b[38;2;128;128;128m',
  yellow: '\x1b[38;2;255;215;0m',
  magenta: '\x1b[38;2;255;0;255m',
};

// Premium visual banner
const banner = `
${colors.purple}${colors.bold}██████╗ ██████╗  █████╗ ██╗███╗   ██╗███████╗██╗   ██╗███████╗██╗     
██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║██╔════╝██║   ██║██╔════╝██║     
██████╔╝██████╔╝███████║██║██╔██╗ ██║█████╗  ██║   ██║█████╗  ██║     
██╔══██╗██╔══██╗██╔══██║██║██║╚██╗██║██╔══╝  ██║   ██║██╔══╝  ██║     
██████╔╝██║  ██║██║  ██║██║██║ ╚████║██║     ╚██████╔╝███████╗███████╗
╚══════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝╚═╝      ╚═════╝ ╚══════╝╚══════╝${colors.reset}
 
 ${colors.cyan}${colors.bold}⚡ BrainFuel Development Launcher | Automated Run System${colors.reset}
 ${colors.gray}───────────────────────────────────────────────────────────────${colors.reset}
`;

// Required dependencies to validate
const requiredPackages = [
  'next',
  'react',
  'tailwindcss',
  'framer-motion',
  'react-markdown',
  'remark-math',
  'rehype-katex',
  'katex',
  'mermaid',
  'pdf-parse',
  'tesseract.js',
  'pdf2pic',
  'sharp'
];

async function main() {
  console.log(banner);
  
  // Parse command line arguments
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    showHelp();
  }

  const isDebug = process.argv.includes('--debug') || process.argv.includes('-d');
  const cleanCache = process.argv.includes('--clean') || process.argv.includes('-c');
  
  let targetPort = 3000;
  const portIndex = process.argv.findIndex(arg => arg === '--port' || arg === '-p');
  if (portIndex !== -1 && process.argv[portIndex + 1]) {
    const parsedPort = parseInt(process.argv[portIndex + 1], 10);
    if (!isNaN(parsedPort)) {
      targetPort = parsedPort;
    }
  }

  try {
    // 1. NODE VERSION VALIDATION
    checkNodeVersion();

    // 2. ENVIRONMENT VALIDATION & GENERATION
    checkEnvironment();

    // 3. CACHE CLEANING
    if (cleanCache) {
      performCacheCleanup();
    }

    // 4. DEPENDENCY VALIDATION
    validateDependencies();

    // 5. PACKAGE INTEGRITY & OCR DIAGNOSTICS
    await runHealthCheck(isDebug);

    // 6. PORT MANAGEMENT
    const finalPort = await resolvePort(targetPort);

    // 7. START DEV SERVER
    startDevServer(finalPort);
    
    // 8. WATCH AND OPEN BROWSER
    watchAndOpenBrowser(finalPort, isDebug);

  } catch (error) {
    console.error(`\n${colors.red}${colors.bold}❌ CRITICAL WORKSPACE FAILURE${colors.reset}`);
    console.error(`${colors.red}${error.message}${colors.reset}`);
    if (isDebug && error.stack) {
      console.error(`\n${colors.gray}${error.stack}${colors.reset}`);
    } else {
      console.error(`\n${colors.yellow}💡 Try running this command to get deep diagnostics: ${colors.bold}node scripts/healthcheck.js${colors.reset}`);
    }
    process.exit(1);
  }
}

// Check Node.js version matches specifications (Node 20+)
function checkNodeVersion() {
  const version = process.versions.node;
  const major = parseInt(version.split('.')[0], 10);
  
  console.log(`📡 Checking Node.js version... Current: ${colors.cyan}v${version}${colors.reset}`);
  
  if (major < 20) {
    throw new Error(`Incompatible Node.js version! BrainFuel requires Node 20.0.0 or higher.\n   Please install a compatible Node version (recommended: v20 or LTS).`);
  }
}

// Check if .env.local exists, create if missing, or warn if default
function checkEnvironment() {
  const envPath = path.join(rootDir, '.env.local');
  
  console.log(`🔑 Checking environment configurations...`);
  
  if (!fs.existsSync(envPath)) {
    console.log(`   ${colors.orange}⚠️  Missing .env.local in project root.${colors.reset}`);
    const defaultTemplate = `# BrainFuel Environment Variables
# Used for authenticating Groq (gsk_...) or OpenAI (sk-...) API models.
# If left as placeholder or empty, mock responses will be served instead.
NEXT_PUBLIC_AI_API_KEY=your_api_key_here
`;
    fs.writeFileSync(envPath, defaultTemplate, 'utf8');
    console.log(`   ${colors.green}📝 Created .env.local with a placeholder template.${colors.reset}`);
  }
  
  // Read and validate key status
  const content = fs.readFileSync(envPath, 'utf8');
  const lines = content.split('\n');
  
  let apiKey = '';
  for (const line of lines) {
    if (line.startsWith('AI_API_KEY=') || line.startsWith('NEXT_PUBLIC_AI_API_KEY=')) {
      apiKey = line.split('=')[1].trim();
      break;
    }
  }
  
  if (!apiKey || apiKey === 'your_api_key_here') {
    console.log(`   ${colors.yellow}💡 Tip: Using default placeholder API key. The application will run in MOCK mode.${colors.reset}`);
    console.log(`      To enable live AI features, add your Groq/OpenAI key to ${colors.bold}.env.local${colors.reset}.`);
  } else {
    const isGroq = apiKey.startsWith('gsk_');
    const masked = apiKey.substring(0, 7) + '...' + apiKey.substring(Math.max(0, apiKey.length - 4));
    console.log(`   ${colors.green}✓ API Key validated (${isGroq ? 'Groq' : 'OpenAI'} format: ${colors.bold}${masked}${colors.cyan})${colors.reset}`);
  }
}

// Clean corrupted caches
function performCacheCleanup() {
  const nextDir = path.join(rootDir, '.next');
  console.log(`🧹 Cache cleanup requested. Safely clearing builder caches...`);
  if (fs.existsSync(nextDir)) {
    try {
      fs.rmSync(nextDir, { recursive: true, force: true });
      console.log(`   ${colors.green}✓ Cleared .next folder and Turbopack cached assets.${colors.reset}`);
    } catch (e) {
      console.log(`   ${colors.yellow}⚠️  Could not clear .next directory fully: ${e.message}${colors.reset}`);
    }
  } else {
    console.log(`   ${colors.gray}ℹ️ No .next directory found. Cache is already clean.${colors.reset}`);
  }
}

// Package.json dependency check and autoinstallation
function validateDependencies() {
  const nodeModulesPath = path.join(rootDir, 'node_modules');
  const packageJsonPath = path.join(rootDir, 'package.json');
  
  console.log(`📦 Checking package dependencies...`);
  
  if (!fs.existsSync(nodeModulesPath)) {
    console.log(`   ${colors.orange}⚠️  node_modules not found. Performing fresh npm install...${colors.reset}`);
    runNpmInstall();
    return;
  }
  
  // Check if packages are missing
  const missing = [];
  for (const pkg of requiredPackages) {
    const pkgFolder = path.join(nodeModulesPath, pkg);
    if (!fs.existsSync(pkgFolder)) {
      missing.push(pkg);
    }
  }
  
  if (missing.length > 0) {
    console.log(`   ${colors.yellow}⚠️  Missing ${missing.length} package(s): ${colors.bold}${missing.join(', ')}${colors.reset}`);
    console.log(`   Installing missing packages dynamically...`);
    try {
      execSync(`npm install ${missing.join(' ')}`, { stdio: 'inherit', cwd: rootDir });
      console.log(`   ${colors.green}✓ Missing packages successfully installed.${colors.reset}`);
    } catch (err) {
      throw new Error(`Failed to dynamically install missing packages: ${err.message}`);
    }
  } else {
    console.log(`   ${colors.green}✓ All required node_modules directories are present.${colors.reset}`);
  }
}

// Run full npm install
function runNpmInstall() {
  try {
    console.log(`   ${colors.cyan}⚙️  Installing system dependencies, please wait...${colors.reset}`);
    execSync('npm install', { stdio: 'inherit', cwd: rootDir });
    console.log(`   ${colors.green}✓ Workspace dependencies installed successfully.${colors.reset}`);
  } catch (err) {
    throw new Error(`Full 'npm install' failed: ${err.message}\n   Try running 'npm install' manually to see specific issues.`);
  }
}

// Package health check and native package diagnostics
async function runHealthCheck(isDebug) {
  console.log(`🔍 Validating library compilation and OCR systems...`);
  
  const healthChecks = [
    { name: 'NextJS Core', id: 'next' },
    { name: 'React Framework', id: 'react' },
    { name: 'Tailwind CSS', id: 'tailwindcss' },
    { name: 'Framer Motion', id: 'framer-motion' },
    { name: 'Math Formatting (katex)', id: 'katex' },
    { name: 'Flowcharting (mermaid)', id: 'mermaid' },
    { name: 'OCR Processor (tesseract.js)', id: 'tesseract.js' },
    { name: 'PDF Parser (pdf-parse)', id: 'pdf-parse' },
    { name: 'PDF Converter (pdf2pic)', id: 'pdf2pic' },
    { name: 'Image Optimizer (sharp)', id: 'sharp' }
  ];
  
  let hasFailures = false;
  
  for (const item of healthChecks) {
    try {
      // Test dynamic import/require resolving
      try {
        require.resolve(item.id, { paths: [rootDir] });
      } catch (e) {
        if (e.code !== 'ERR_REQUIRE_ESM' && e.code !== 'MODULE_NOT_FOUND') {
          throw e;
        }
        if (e.code === 'MODULE_NOT_FOUND') {
          // Double check package exists under scope
          if (!fs.existsSync(path.join(rootDir, 'node_modules', item.id))) {
            throw new Error('Not found in node_modules');
          }
        }
      }
      
      // Native validation tests
      if (item.id === 'sharp') {
        const sharp = require(path.join(rootDir, 'node_modules', 'sharp'));
        if (typeof sharp !== 'function' && typeof sharp.default !== 'function') {
          throw new Error('Native loader check failed');
        }
      }
      
      if (item.id === 'pdf-parse') {
        require(path.join(rootDir, 'node_modules', 'pdf-parse'));
      }
      
      if (isDebug) {
        console.log(`   ${colors.green}✓${colors.reset} ${item.name}: ${colors.cyan}Operational${colors.reset}`);
      }
    } catch (err) {
      console.log(`   ${colors.red}✗ ${item.name} load failed: ${err.message}${colors.reset}`);
      hasFailures = true;
      
      if (item.id === 'sharp') {
        console.log(`      ${colors.yellow}💡 Sharp loading error. Sharp contains platform-dependent native binary bindings.${colors.reset}`);
        console.log(`      To fix, execute: ${colors.bold}npm rebuild sharp${colors.reset} or ${colors.bold}npm install --force sharp${colors.reset}`);
      }
    }
  }
  
  if (hasFailures) {
    console.log(`   ${colors.yellow}⚠️  Some dependency libraries reported compilation or platform loading issues.${colors.reset}`);
  } else {
    console.log(`   ${colors.green}✓ Package Health: All math, render, and OCR packages successfully validated.${colors.reset}`);
  }
}

// TCP Port occupancy detection and auto-switch
function checkPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        resolve(false);
      } else {
        resolve(true); // Other error, consider free
      }
    });
    server.once('listening', () => {
      server.close();
      resolve(true);
    });
    server.listen(port, 'localhost');
  });
}

async function resolvePort(port) {
  let finalPort = port;
  const isFree = await checkPortFree(finalPort);
  
  if (!isFree) {
    console.log(`🔌 Port ${port} busy... Scanning next open ports.`);
    while (true) {
      finalPort++;
      const free = await checkPortFree(finalPort);
      if (free) {
        console.log(`   ${colors.orange}💡 Port ${port} busy → using ${finalPort}${colors.reset}`);
        break;
      }
      if (finalPort > port + 10) {
        throw new Error(`Unable to allocate local development ports from ${port} to ${finalPort}. Please shut down running services.`);
      }
    }
  } else {
    console.log(`🔌 Port ${port} is available.`);
  }
  return finalPort;
}

// Spawn developer server
function startDevServer(port) {
  console.log(`\n${colors.bold}${colors.purple}🚀 Starting BrainFuel Development Server...${colors.reset}`);
  console.log(`${colors.gray}   Press Ctrl+C at any time to shut down the server.${colors.reset}\n`);
  
  const isWindows = process.platform === 'win32';
  const command = isWindows ? 'npx.cmd' : 'npx';
  const args = ['next', 'dev', '-p', port.toString()];
  
  const serverProcess = spawn(command, args, {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, PORT: port.toString() }
  });
  
  serverProcess.on('close', (code) => {
    if (code !== 0 && code !== null) {
      console.log(`\n${colors.red}${colors.bold}❌ Next.js Dev Server stopped with error exit code: ${code}${colors.reset}`);
      console.log(`${colors.yellow}💡 Solution: Run ${colors.bold}./run.sh --clean${colors.reset} to clear build caches, or run full package diagnostic with ${colors.bold}node scripts/healthcheck.js${colors.reset}`);
    } else {
      console.log(`\n${colors.cyan}👋 Dev Server stopped cleanly.${colors.reset}`);
    }
    process.exit(code || 0);
  });
  
  // Clean termination bubbling
  const killSelf = () => {
    try {
      serverProcess.kill('SIGINT');
    } catch(e){}
    process.exit(0);
  };
  process.on('SIGINT', killSelf);
  process.on('SIGTERM', killSelf);
}

// Watch port and automatically launch browser
function watchAndOpenBrowser(port, isDebug) {
  const url = `http://localhost:${port}`;
  let launched = false;
  
  const watcher = setInterval(() => {
    const req = http.get(url, (res) => {
      if (!launched) {
        launched = true;
        clearInterval(watcher);
        console.log(`\n${colors.cyan}✨ Website ready! Launching your browser at ${colors.bold}${url}${colors.reset}...`);
        openBrowser(url, isDebug);
      }
    });
    
    req.on('error', () => {
      // Silent retry until server starts responding
    });
    
    req.end();
  }, 400);
  
  // Timeout browser open safety check after 45s
  setTimeout(() => {
    clearInterval(watcher);
  }, 45000);
}

function openBrowser(url, isDebug) {
  const { exec } = require('child_process');
  let cmd;
  switch (process.platform) {
    case 'darwin':
      cmd = `open "${url}"`;
      break;
    case 'win32':
      cmd = `start "" "${url}"`;
      break;
    default:
      cmd = `xdg-open "${url}"`;
  }
  
  exec(cmd, (err) => {
    if (err && isDebug) {
      console.error(`   ${colors.gray}[Debug] Autoplay browser command failed: ${err.message}${colors.reset}`);
    }
  });
}

function showHelp() {
  console.log(`
 ${colors.bold}${colors.purple}BrainFuel Run System Help Menu${colors.reset}
  
  ${colors.bold}Usage:${colors.reset}
    ${colors.cyan}./run.sh [options]${colors.reset}       (Mac / Linux)
    ${colors.cyan}run.bat [options]${colors.reset}       (Windows)
    
  ${colors.bold}Options:${colors.reset}
    ${colors.cyan}-c, --clean${colors.reset}             Clears building cache (.next/) before starting
    ${colors.cyan}-p, --port <number>${colors.reset}     Overrides default port 3000 manually
    ${colors.cyan}-d, --debug${colors.reset}             Enables verbose check output and package tracking
    ${colors.cyan}-h, --help${colors.reset}              Displays this CLI guide
  `);
  process.exit(0);
}

// Run execution
main();
