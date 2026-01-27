import React from "react";
import Board from "../Board/Board";
import BoardProvider from "../BoardProvider";
import ToolBar from "../ToolBar/ToolBar";
import ToolBox from "../ToolBox/ToolBox";
import ToolBoxProvider from "../ToolBoxProvider";
import DashboardBtn from "../DashboardBtn/DashboardBtn";
const QuickBoard = ({ showDashboardBtn }) => {
  return (
    <BoardProvider>
      <ToolBoxProvider>

        {showDashboardBtn && <DashboardBtn />}

        <Board />
        <ToolBar />
        <ToolBox />

      </ToolBoxProvider>
    </BoardProvider>
  );
};

export default QuickBoard;

