import React, { useState, useEffect } from 'react';
import './App.css';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const API_KEY = 'your-secret-api-key'; // Must match server

function App() {
    const [activeTab, setActiveTab] = useState('Overview');
    const [alerts, setAlerts] = useState([]);
    const [docs, setDocs] = useState([]);
    const [news, setNews] = useState([]);

    const fetchData = async (url, setter) => {
        try {
            const response = await fetch(url, {
                headers: { 'x-api-key': API_KEY }
            });
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            setter(data);
        } catch (error) {
            console.error(`Failed to fetch from ${url}:`, error);
        }
    };

    useEffect(() => {
        fetchData('/api/alerts', setAlerts);
        fetchData('/api/docs', setDocs);
        fetchData('/api/news', setNews);

        const ws = new WebSocket(`ws://${window.location.host.replace('3000', '8000')}`);
        ws.onopen = () => console.log('WebSocket Connected');
        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            console.log('WebSocket Message:', message);
            if (message.type === 'NEW_ALERT') {
                setAlerts(prevAlerts => [message.payload, ...prevAlerts]);
            }
        };
        ws.onclose = () => console.log('WebSocket Disconnected');

        return () => ws.close();
    }, []);

    const toolReadinessData = {
        labels: ['Git', 'PWSH 7', 'Node v24', 'Python 3.13', 'Docker', 'Ollama'],
        datasets: [{
            label: 'Readiness Score',
            data: [100, 95, 100, 80, 98, 90],
            backgroundColor: 'rgba(77, 136, 255, 0.6)',
            borderColor: 'rgba(77, 136, 255, 1)',
            borderWidth: 1,
        }],
    };

    const auditTimelineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Audits Completed',
            data: [5, 7, 4, 6, 8, 5],
            fill: false,
            borderColor: 'rgb(255, 99, 132)',
            tension: 0.1,
        }],
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview':
                return <OverviewTab alerts={alerts} news={news} />;
            case 'Businesses':
                return <DocsTab docs={docs} />;
            default:
                return <div>Content for {activeTab}</div>;
        }
    };

    return (
        <div className="App">
            <header className="header">
                <h1>K.O. Dynasty Dashboard</h1>
            </header>
            <div className="main-content">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                <main className="content-area">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}

const Sidebar = ({ activeTab, setActiveTab }) => {
    const tabs = ['Overview', 'Personal', 'Businesses', 'Projects', 'Simulation', 'Logs'];
    return (
        <nav className="sidebar">
            <ul className="nav-tabs">
                {tabs.map(tab => (
                    <li key={tab}>
                        <button
                            className={activeTab === tab ? 'active' : ''}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

const OverviewTab = ({ alerts, news }) => (
    <div className="tab-content">
        <div className="alerts-card">
            <h2>Live Alerts</h2>
            <ul className="alerts-list">
                {alerts.slice(0, 5).map(alert => (
                    <li key={alert.id} className="alert-item">
                        <span>{alert.priority}</span>
                        <span>{alert.message}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="charts-container">
            <div className="chart-card">
                <h3>Tool Readiness</h3>
                <Bar data={toolReadinessData} />
            </div>
            <div className="chart-card">
                <h3>Audit Timeline</h3>
                <Line data={auditTimelineData} />
            </div>
        </div>
        <div className="news-card">
            <h2>Lesotho News</h2>
            <ul className="news-list">
                {news.map((item, index) => (
                    <li key={index} className="news-item">
                        <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}</a>
                        <p>{item.contentSnippet}</p>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const DocsTab = ({ docs }) => (
     <div className="tab-content docs-card">
        <h2>Business Documents</h2>
        <ul>
            {docs.map(doc => (
                <li key={doc.name}><strong>{doc.name}</strong> ({doc.type}) - <code>{doc.path}</code></li>
            ))}
        </ul>
    </div>
);


export default App;
