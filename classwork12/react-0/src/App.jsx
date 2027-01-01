
import Header from "./components/Header.jsx";
import Person from "./components/Person.jsx";
import Course from "./components/Course.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <>
            <Header />
            <Person />

            <Course title="MERN Full Stack" duration={80} fees={14000} />
            <Course title="Java Full Stack" duration={120} fees={18000} />
            <Course title="Agentic AI" duration={60} fees={12000} />
            <Course title="Device Drivers" duration={150} fees={24000} />

            <Footer />
        </>
    );
}

export default App;
