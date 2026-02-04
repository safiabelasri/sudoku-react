import React, { useState } from 'react';
import './App.css';

const initialGrid = [
  [-1, 5, -1, 9, -1, -1, -1, -1, -1],
  [8, -1, -1, -1, 4, -1, 3, -1, 7],
  [-1, -1, -1, 2, 8, -1, 1, 9, -1],
  [5, 3, 8, 6, -1, 7, 9, 4, -1],
  [-1, 2, -1, 3, -1, 1, -1, -1, -1],
  [1, -1, 9, 8, -1, 4, 6, 2, 3],
  [9, -1, 7, 4, -1, -1, -1, -1, -1],
  [-1, 4, 5, -1, -1, -1, 2, -1, 9],
  [-1, -1, -1, -1, 3, -1, -1, 7, -1],
];

function App() {
  const [sudokuGrid, setSudokuGrid] = useState(initialGrid);

  const getDeepCopy = (arr) => JSON.parse(JSON.stringify(arr));

  const onInputChange = (e, row, col) => {
    const value = parseInt(e.target.value) || -1;
    if (value === -1 || (value >= 1 && value <= 9)) {
      const updatedGrid = getDeepCopy(sudokuGrid);
      updatedGrid[row][col] = value;
      setSudokuGrid(updatedGrid);
    }
  };

  const checkRow = (grid, row, num) => !grid[row].includes(num);

  const checkCol = (grid, col, num) => !grid.some((row) => row[col] === num);

  const checkBox = (grid, row, col, num) => {
    const rowStart = row - (row % 3);
    const colStart = col - (col % 3);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[rowStart + i][colStart + j] === num) {
          return false;
        }
      }
    }
    return true;
  };

  const isValid = (grid, row, col, num) => 
    checkRow(grid, row, num) && checkCol(grid, col, num) && checkBox(grid, row, col, num);

  const getNextCell = (row, col) => 
    col < 8 ? [row, col + 1] : row < 8 ? [row + 1, 0] : [null, null];

  const solveSudoku = (grid, row = 0, col = 0) => {
    if (row === null || col === null) return true;
    if (grid[row][col] !== -1) {
      const [nextRow, nextCol] = getNextCell(row, col);
      return solveSudoku(grid, nextRow, nextCol);
    }

    for (let num = 1; num <= 9; num++) {
      if (isValid(grid, row, col, num)) {
        grid[row][col] = num;
        const [nextRow, nextCol] = getNextCell(row, col);
        if (solveSudoku(grid, nextRow, nextCol)) return true;
        grid[row][col] = -1;
      }
    }
    return false;
  };

  const handleSolve = () => {
    const gridCopy = getDeepCopy(sudokuGrid);
    solveSudoku(gridCopy);
    setSudokuGrid(gridCopy);
  };

  const handleReset = () => setSudokuGrid(getDeepCopy(initialGrid));

  return (
    <div className="App">
      <div className="App-header">
        <h1>Sudoku Game</h1>
        <table>
          <tbody>
            {sudokuGrid.map((row, rowIndex) => (
              <tr key={rowIndex} className={(rowIndex + 1) % 3 === 0 ? 'bBorder' : ''}>
                {row.map((cell, colIndex) => (
                  <td key={`${rowIndex}-${colIndex}`} className={(colIndex + 1) % 3 === 0 ? 'rBorder' : ''}>
                    <input
                      value={cell === -1 ? '' : cell}
                      onChange={(e) => onInputChange(e, rowIndex, colIndex)}
                      className="cellInput"
                      disabled={initialGrid[rowIndex][colIndex] !== -1}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="buttonConstraint">
          <button className="buttonButton" onClick={handleSolve}>Solve</button>
          <button className="ResetButton" onClick={handleReset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
