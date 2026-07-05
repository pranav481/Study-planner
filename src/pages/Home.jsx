import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <section className="hero">
                <h1>Study Planner and Helper</h1>
                <p className="tagline">Play Smart. Study Better.</p>
                <Link to="/planner" className="btn">Start Planning</Link>
            </section>

            <section className="features">
                <div className="feature-card">
                    <h3>Plan Studies</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Organize your subjects and schedule study sessions effectively.</p>
                </div>
                <div className="feature-card">
                    <h3>Track Tasks</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Never miss a deadline by logging your assignments and homework.</p>
                </div>
                <div className="feature-card">
                    <h3>Monitor Progress</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Visualize your achievements and reach your study goals.</p>
                </div>
            </section>

            <section className="card" style={{ textAlign: 'center', fontStyle: 'italic', maxWidth: '800px', margin: '0 auto', borderLeft: '4px solid var(--accent-pink)' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>"Success is no accident. It is hard work, perseverance, learning, studying, sacrifice and most of all,
                    love of what you are doing or learning to do."</p>
            </section>
        </div>
    );
};

export default Home;
