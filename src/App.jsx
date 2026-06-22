import Header from './Header';
import Footer from './Footer';
import './App.css'; // если хотите использовать стили

function App() {
    return (
        <div className="app">
            <Header title="Привет, мир React!" />
            <main>
                <p>Это основной контент страницы. Здесь может быть любой текст.</p>
            </main>
            <Footer copyrightText="© 2024 Моя компания" />
        </div>
    );
}

export default App;