import { useState, type ChangeEvent } from "react";

interface DataRow {
    [key: string]: unknown;
}

export default function Upload() {
    const [data, setData] = useState<DataRow[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFileName(file.name);
        }
    };

    const handleUpload = () => {
        const fileInput = document.querySelector<HTMLInputElement>('.file-input');
        const file = fileInput?.files?.[0];

        if (!file) {
            setError("Please select a file first.");
            return;
        }

        setError("");
        setLoading(true);
        setData([]);
        setHeaders([]);

        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const content = e.target?.result as string;
                const parsed = JSON.parse(content);
                setTimeout(() => {
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        const keys = Object.keys(parsed[0]);
                        setHeaders(keys);
                        setData(parsed);
                    } else if (typeof parsed === 'object' && parsed !== null) {
                        const keys = Object.keys(parsed);
                        setHeaders(keys);
                        setData([parsed]);
                    } else {
                        setError("JSON must be an array of objects or an object.");
                    }
                    setLoading(false);
                }, 3000);
            } catch {
                setError("Invalid JSON file.");
                setLoading(false);
            }
        };

        reader.onerror = () => {
            setError("Error reading file.");
            setLoading(false);
        };

        reader.readAsText(file);
    };

    const renderSkeletonLoader = () => (
        <div className="skeleton-loader">
            <div className="skeleton-header"></div>
            {[...Array(5)].map((_, rowIndex) => (
                <div key={rowIndex} className="skeleton-row">
                    {[...Array(4)].map((_, cellIndex) => (
                        <div key={cellIndex} className="skeleton-cell"></div>
                    ))}
                </div>
            ))}
        </div>
    );

    const renderTable = () => (
        <div className="data-table-container">
            <table>
                <thead>
                    <tr>
                        {headers.map((header) => (
                            <th key={header}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {headers.map((header) => (
                                <td key={header}>
                                    {typeof row[header] === 'object'
                                        ? JSON.stringify(row[header])
                                        : String(row[header] ?? '')}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="flex">
            <main className="upload-container">
                <h1>Upload Data</h1>
                <div className="upload-controls">
                    <input
                        type="file"
                        className="file-input"
                        accept=".json"
                        onChange={handleFileChange}
                    />
                    <button
                        className="upload-btn"
                        onClick={handleUpload}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Upload"}
                    </button>
                    {fileName && <span>Selected: {fileName}</span>}
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}

                {loading && renderSkeletonLoader()}

                {!loading && data.length > 0 && renderTable()}
            </main>
        </div>
    );
}