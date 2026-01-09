import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import data from './data.json';

interface Question {
    id: string;
    q: string;
    a: string;
    category: string;
}

interface Category {
    id: string;
    title: string;
    gradient: string;
    image: string;
    questions: Question[];
}

function HomePage() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const categories: Category[] = data.categories;

    const filteredCategories = categories.map(category => ({
        ...category,
        questions: category.questions.filter(
            q => q.q.includes(searchTerm) || q.a.includes(searchTerm)
        )
    })).filter(category => category.questions.length > 0);

    const displayCategories = selectedCategory
        ? filteredCategories.filter(c => c.id === selectedCategory)
        : filteredCategories;

    const handleQuestionClick = (categoryId: string, questionId: string) => {
        navigate(`/${categoryId}/${questionId}`);
    };

    return (
        <div className="homepage">
            {/* Header */}
            <header className="header">
                <div className="container">
                    <div className="header-content">
                        <div className="badge-container animate-fadeInUp">
                            <span className="premium-badge">Front-End Developer Path 2026</span>
                        </div>
                        <h1 className="animate-fadeInUp">
                            🚀 أكاديمية المطور المحترف
                        </h1>
                        <p className="header-subtitle animate-fadeInUp">
                            المرجع الشامل لأهم أسئلة الإنترفيو والمفاهيم التقنية العميقة التي تميز المبرمج الحقيقي.
                        </p>
                        <div className="header-stats animate-fadeInUp">
                            <div className="stat-item">
                                <span className="stat-value">{data.categories.length}</span>
                                <span className="stat-label">مسارات تعليمية</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <span className="stat-value">
                                    {data.categories.reduce((acc, cat) => acc + cat.questions.length, 0)}
                                </span>
                                <span className="stat-label">سؤال وجواب</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Search Bar */}
            <section className="search-section">
                <div className="container">
                    <div className="search-wrapper">
                        <div className="search-input-container">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="ابحث عن مفهوم، مشكلة، أو حل برمجى..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="category-filter">
                <div className="container">
                    <div className="filter-scroll">
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${selectedCategory === null ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(null)}
                            >
                                <span className="btn-icon">📁</span>
                                الكل
                            </button>
                            {categories.map(category => (
                                <button
                                    key={category.id}
                                    className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category.id)}
                                    style={{
                                        '--category-color': category.gradient.includes('#') ? category.gradient.split('#')[1].substring(0, 6) : '667eea'
                                    } as any}
                                >
                                    <span className="btn-icon">{category.title.split(' ')[0]}</span>
                                    {category.title.split('–')[0].replace(/[^ا-يأ-يa-zA-Z\s]/g, '').trim()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Questions Grid */}
            <main className="main-content">
                <div className="container">
                    {displayCategories.map((category, idx) => (
                        <section key={category.id} className="category-section" style={{ animationDelay: `${idx * 0.1}s` }}>
                            <div className="category-header">
                                <h2 className="category-title" style={{
                                    background: category.gradient,
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}>
                                    {category.title}
                                </h2>
                                <div className="category-count">{category.questions.length} سؤال</div>
                            </div>

                            <div className="questions-grid">
                                {category.questions.map((question, qIdx) => (
                                    <div
                                        key={qIdx}
                                        className="question-card"
                                        onClick={() => handleQuestionClick(category.id, question.id)}
                                    >
                                        <div className="question-header">
                                            <h3 className="question-text">{question.q}</h3>
                                            <div className="card-actions">
                                                <span className="expand-icon">←</span>
                                            </div>
                                        </div>

                                        <div className="short-answer">
                                            <p className="answer-summary">{question.a}</p>
                                        </div>
                                        <div className="card-footer">
                                            <span className="read-more">اقرأ المزيد الشرح التقني...</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}

                    {displayCategories.length === 0 && (
                        <div className="no-results">
                            <div className="no-results-icon">🕵️‍♂️</div>
                            <p>لم نجد نتائج لـ "{searchTerm}"</p>
                            <button className="btn-reset" onClick={() => setSearchTerm('')}>مسح البحث</button>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-logo">🚀 أكاديمية المطور</div>
                        <p>صُممت هذه الأكاديمية لتكون الدليل العملي لكل مبرمج يسعى للتميز واحتراف سوق العمل.</p>
                        <div className="footer-links">
                            <span className="badge">Code with Passion</span>
                            <span className="badge">Stay Hungry, Stay Foolish</span>
                        </div>
                        <div className="copyright">© 2026 جميع الحقوق محفوظة لـ أكاديمية الدوز البرمجية</div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default HomePage;
