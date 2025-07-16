import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get report by ID
  app.get("/api/report/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const report = await storage.getReport(id);
      
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }
      
      res.json(report);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get evidence by clause ID
  app.get("/api/evidence/:clauseId", async (req, res) => {
    try {
      const clauseId = req.params.clauseId;
      const evidence = await storage.getEvidenceByClause(clauseId);
      res.json(evidence);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Generate signed URL for evidence download
  app.get("/api/signedUrl", async (req, res) => {
    try {
      const { key } = req.query;
      
      if (!key || typeof key !== 'string') {
        return res.status(400).json({ message: "S3 key is required" });
      }
      
      // In a real implementation, this would generate a signed S3 URL
      // For now, we'll return a mock URL
      const signedUrl = `https://mock-s3-bucket.s3.amazonaws.com/${key}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=mock`;
      
      res.json({ signedUrl });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Export PDF endpoint
  app.post("/api/exportPDF", async (req, res) => {
    try {
      // In a real implementation, this would use react-to-print or puppeteer
      // to generate a PDF from the current DOM
      
      res.json({ 
        message: "PDF export initiated",
        downloadUrl: "/api/download/report.pdf"
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
