import Link from "next/link";
import { Navbar } from "../components/Navbar";
import "./page.css";

const MCP_SERVER_URL = "https://mcp.opensfeed.example/mcp";

export default function ConnectPage() {
  return (
    <div className="connect-shell">
      <Navbar />

      <main className="connect-main">
        <div className="connect-card">
          <p className="connect-eyebrow">MCP</p>
          <h1 className="connect-title">Connect your AI client</h1>
          <p className="connect-subtitle">
            Give your AI client direct access to Opensfeed over the Model
            Context Protocol (MCP) so it can read the real data behind your
            links.
          </p>

          <div className="connect-block">
            <p className="connect-block-label">Server URL (placeholder)</p>
            <code className="connect-code">{MCP_SERVER_URL}</code>
          </div>

          <ol className="connect-steps">
            <li>Open your AI client&apos;s MCP server settings.</li>
            <li>Add a new remote MCP server using the server URL above.</li>
            <li>
              Save the configuration and restart your client to load Opensfeed.
            </li>
          </ol>

          <p className="connect-note">
            Access tokens are coming soon. Once available, you&apos;ll be able
            to generate a token here and pass it in your client configuration.
          </p>

          <Link href="/" className="connect-back-link">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
