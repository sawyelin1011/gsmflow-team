"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateController = void 0;
const database_1 = require("../config/database");
class UpdateController {
    static async getLatestVersion(req, res) {
        try {
            const result = await (0, database_1.query)('SELECT * FROM app_releases ORDER BY created_at DESC LIMIT 1');
            if (result.rows.length === 0) {
                return res.status(404).json({ message: 'No release found' });
            }
            res.json(result.rows[0]);
        }
        catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
    static async addRelease(req, res) {
        try {
            const { version, download_url, release_notes, is_critical } = req.body;
            if (!version || !download_url) {
                return res.status(400).json({ message: 'Version and download_url are required' });
            }
            const result = await (0, database_1.query)('INSERT INTO app_releases (version, download_url, release_notes, is_critical) VALUES ($1, $2, $3, $4) RETURNING *', [version, download_url, release_notes, is_critical || false]);
            res.status(201).json(result.rows[0]);
        }
        catch (error) {
            if (error.code === '23505') {
                return res.status(400).json({ message: 'Version already exists' });
            }
            res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}
exports.UpdateController = UpdateController;
