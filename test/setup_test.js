// Git verification test setup
const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('Project Setup Tests', () => {
    it('should have proper git configuration', () => {
        // Check if .git directory exists
        const gitDir = path.join(__dirname, '..', '.git');
        assert.strictEqual(
            fs.existsSync(gitDir),
            true,
            'Git repository not initialized'
        );
    });

    it('should have main branch as default', async () => {
        const { execSync } = require('child_process');
        const currentBranch = execSync('git branch --show-current')
            .toString()
            .trim();
        assert.strictEqual(
            currentBranch,
            'main',
            'Not on main branch'
        );
    });

    it('should have remote origin configured', () => {
        const { execSync } = require('child_process');
        const remotes = execSync('git remote -v')
            .toString()
            .trim();
        assert.ok(
            remotes.includes('origin'),
            'Remote origin not configured'
        );
    });
});