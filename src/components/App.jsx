import Header from "./Header";
import NewMain from "./NewMain";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Question from "./Question";
import NextButton from "./NextButton";
import Progress from "./Progress";
import FinishedScreen from "./FinishedScreen";
import Footer from "./Footer";
import Timer from "./Timer";
import { useQuiz } from "../context/QuizContext";

export default function App() {
  const { status } = useQuiz();

  const currentYear = new Date().getFullYear();

  return (
    <div className="app">
      <Header />
      <NewMain className="main">
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && <StartScreen />}
        {status === "active" && (
          <>
            <Progress />
            <Question />
            <Footer>
              <Timer />
            </Footer>
            <NextButton />
          </>
        )}
        {status === "finished" && <FinishedScreen />}
      </NewMain>
      <footer className="ownFooter">
        ®️ {currentYear} by erickfuentes v1.0.0
      </footer>
    </div>
  );
}
