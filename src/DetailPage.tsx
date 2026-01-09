import { useParams, useNavigate } from 'react-router-dom';
import './DetailPage.css';
import data from './data.json';

interface Question {
    id: string;
    q: string;
    a: string;
    problem?: string;
    details?: string;
    searchKeywords?: string[];
    category: string;
}

interface Category {
    id: string;
    title: string;
    gradient: string;
    image: string;
    questions: Question[];
}

function DetailPage() {
    const { categoryId, questionId } = useParams<{ categoryId: string; questionId: string }>();
    const navigate = useNavigate();

    const categories: Category[] = data.categories;
    const category = categories.find(c => c.id === categoryId);
    const question = category?.questions.find(q => q.id === questionId);

    if (!question || !category) {
        return (
            <div className="detail-page error-page">
                <div className="container">
                    <h1>😕 لم نجد هذه الصفحة</h1>
                    <button className="btn-primary" onClick={() => navigate('/')}>
                        العودة للرئيسية
                    </button>
                </div>
            </div>
        );
    }

    // Find next question in same category
    const currentIndex = category.questions.findIndex(q => q.id === questionId);
    const nextQuestion = category.questions[currentIndex + 1];

    return (
        <div className="detail-page">
            {/* Header / Nav */}
            <nav className="detail-nav">
                <div className="container">
                    <button className="back-btn" onClick={() => navigate('/')}>
                        <span className="btn-icon">🏠</span> الرئيسية
                    </button>
                    <div className="breadcrumb-desktop">
                        <span className="breadcrumb-path">{category.title}</span>
                        <span className="breadcrumb-sep">/</span>
                        <span className="breadcrumb-current">{question.q}</span>
                    </div>
                </div>
            </nav>

            <main className="detail-main">
                <div className="container">
                    <div className="detail-layout">
                        {/* Content Side */}
                        <div className="content-side">
                            <header className="content-header">
                                <div className="category-tag" style={{ background: category.gradient }}>
                                    {category.title.replace(/[^ا-يأ-يa-zA-Z\s]/g, '').trim()}
                                </div>
                                <h1 className="main-title">{question.q}</h1>
                                <p className="main-summary">{question.a}</p>
                            </header>

                            <div className="content-grid">
                                {question.problem && (
                                    <section className="detail-section problem-box">
                                        <div className="section-header">
                                            <span className="section-emoji">🤔</span>
                                            <h2>إيه المشكلة اللي الموضوع ده بيحلها؟</h2>
                                        </div>
                                        <div className="section-body">
                                            <p>{question.problem}</p>
                                        </div>
                                    </section>
                                )}

                                {question.details && (
                                    <section className="detail-section info-box">
                                        <div className="section-header">
                                            <span className="section-emoji">💡</span>
                                            <h2>شرح وتفاصيل تقنية</h2>
                                        </div>
                                        <div className="section-body">
                                            <p>{question.details}</p>
                                        </div>
                                    </section>
                                )}

                                {question.searchKeywords && question.searchKeywords.length > 0 && (
                                    <section className="detail-section research-box">
                                        <div className="section-header">
                                            <span className="section-emoji">🔍</span>
                                            <h2>مفاهيم مرتبطة للبحث (Deep Dive)</h2>
                                        </div>
                                        <div className="keywords-grid">
                                            {question.searchKeywords.map((kw, i) => (
                                                <div key={i} className="kw-tag">{kw}</div>
                                            ))}
                                        </div>
                                    </section>
                                )}
                            </div>

                            {nextQuestion && (
                                <div className="next-navigation">
                                    <span className="nav-label">الموضوع التالي في هذا المسار</span>
                                    <div className="next-card" onClick={() => navigate(`/${categoryId}/${nextQuestion.id}`)}>
                                        <div className="next-info">
                                            <h3>{nextQuestion.q}</h3>
                                            <p>{nextQuestion.a}</p>
                                        </div>
                                        <div className="next-arrow">←</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <aside className="sidebar">
                            <div className="sidebar-box">
                                <h3>أسئلة أخرى في هذا القسم</h3>
                                <div className="sidebar-list">
                                    {category.questions
                                        .filter(q => q.id !== questionId)
                                        .map(q => (
                                            <div key={q.id} className="sidebar-item" onClick={() => navigate(`/${categoryId}/${q.id}`)}>
                                                {q.q}
                                            </div>
                                        ))}
                                </div>
                            </div>

                            <div className="sidebar-box promo-box" style={{ background: category.gradient }}>
                                <h4>جاهز للخطوة الجاية؟</h4>
                                <p>استمر في التعلم يومياً لبناء عقلية مطور محترف.</p>
                                <button className="promo-btn" onClick={() => navigate('/')}>تصفح كل المسارات</button>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>

            <footer className="footer detail-footer">
                <div className="container">
                    <p>أكاديمية المطور المحترف - طريقك للاحتراف يبدأ من هنا 🚀</p>
                </div>
            </footer>
        </div>
    );
}

export default DetailPage;
