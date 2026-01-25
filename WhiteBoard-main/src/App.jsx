import Board from "./Components/Board/Board";
import BoardProvider from "./Components/BoardProvider";
import ToolBar from "./Components/ToolBar/ToolBar";
import ToolBox from "./Components/ToolBox/ToolBox";
import ToolBoxProvider from "./Components/ToolBoxProvider";

function App() {
    return (
        <>
            <BoardProvider>
                <ToolBoxProvider>
                    <Board />
                    <ToolBar />
                    <ToolBox />
                </ToolBoxProvider>
            </BoardProvider>
        </>
    );
}

export default App;
