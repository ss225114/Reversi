/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */

import { useEffect, useRef, useState } from "react";
import Black from "../../pieces/Black";
import White from "../../pieces/White";
import ValidMove from "../../asset/ValidMove";

const Cell = (props) => {
  const {
    item,
    rowIndex,
    colIndex,
    setBoard,
    board,
    tempArr,
    player,
    setPlayer,
    setMove,
    move,
    setBlackCount,
    setWhiteCount,
    setWinner,
  } = props;

  let wp = [];
  let bp = [];

  let wpc = 0;
  let bpc = 0;

  // function for finding valid moves
  const validBox = () => {
    let vm = []; // storing valid moves

    if (player === "black") {

      // clear out the previous valid moves after the last turn
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          if (board[i][j] === "v") {
            board[i][j] = 0;
          }
        }
      }
      //updating board state
      // setBoard([...board]);

      // find out the piece indexes
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          // finding the white pieces having adjacent blank spaces
          if (
            board[i][j] === "w" &&
            ((j + 1 < board.length && board[i][j + 1] === 0) ||
              (j - 1 >= 0 && board[i][j - 1] === 0) ||
              (i + 1 < board.length && board[i + 1][j] === 0) ||
              (i - 1 >= 0 && board[i - 1][j] === 0) ||
              (i - 1 >= 0 && j - 1 >= 0 && board[i - 1][j - 1] === 0) ||
              (i - 1 >= 0 &&
                j + 1 < board.length &&
                board[i - 1][j + 1] === 0) ||
              (i + 1 < board.length &&
                j - 1 >= 0 &&
                board[i + 1][j - 1] === 0) ||
              (i + 1 < board.length &&
                j + 1 < board.length &&
                board[i + 1][j + 1] === 0))
          ) {
            wp.push({ row: i, col: j });
          }
          // finding all the black pieces in the board
          if (board[i][j] === "b") {
            bp.push({ row: i, col: j });
          }
        }
      }

      // check for the valid boxes
      for(let i=0; i<wp.length; i++) {
        let idx = wp[i];
        for(let j=0; j<bp.length; j++) {
          if(bp[j].row === idx.row && bp[j].col > idx.col && idx.col - 1>=0 && idx.col + 1<board.length && board[idx.row][idx.col - 1] === 0 && board[idx.row][idx.col + 1] !== 0 && board[idx.row][idx.col + 1] !== 'v') {
            for(let i=idx.col; i<bp[j].col; i++) {
              if(board[idx.row][i] === 0 || board[idx.row][i] === 'v' && idx.col - 1 >= 0) {
                board[idx.row][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row][idx.col - 1] = 'v';
              }
            }
            if(board[idx.row][idx.col - 1] === 'v') {
              vm.push({row: idx.row, col: idx.col - 1});
            }
            // vm.push({row: idx.row, col: idx.col - 1});
            // setMove(true);
          } 
          if(bp[j].row === idx.row && bp[j].col < idx.col && idx.col + 1<board.length && idx.col - 1>=0 && board[idx.row][idx.col + 1] === 0 && board[idx.row][idx.col - 1] !== 0 && board[idx.row][idx.col - 1] !== 'v') {
            for(let i=bp[j].col; i<idx.col; i++) {
              if(board[idx.row][i] === 0 || board[idx.row][i] === 'v' && idx.col + 1 < board.length) {
                board[idx.row][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row][idx.col + 1] = 'v';
              }
            }
            if(board[idx.row][idx.col + 1] === 'v') {
              vm.push({row: idx.row, col: idx.col + 1});
            }
            // vm.push({row: idx.row, col: idx.col + 1});
            // setMove(true);
          }
          if(bp[j].col === idx.col && bp[j].row > idx.row && idx.row - 1>=0 && idx.row + 1<board.length && board[idx.row - 1][idx.col] === 0 && board[idx.row + 1][idx.col] !== 0 && board[idx.row + 1][idx.col] !== 'v') {
            for(let i=idx.row; i<bp[j].row; i++) {
              if(board[i][idx.col] === 0 || board[i][idx.col] === 'v' && idx.row - 1 >= 0) {
                board[idx.row - 1][idx.col] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col] = 'v';
              }
            } 
            if(board[idx.row - 1][idx.col] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col});
            }
            // vm.push({row: idx.row - 1, col: idx.col});
            // setMove(true);
          }
          if(bp[j].col === idx.col && bp[j].row < idx.row && idx.row + 1<board.length && idx.row - 1>=0 && board[idx.row + 1][idx.col] === 0 && board[idx.row - 1][idx.col] !== 0 && board[idx.row - 1][idx.col] !== 'v') {
            for(let i=bp[j].row; i<idx.row; i++) {
              if(board[i][idx.col] === 0 || board[i][idx.col] === 'v' && idx.row + 1 < board.length) {
                board[idx.row + 1][idx.col] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col] = 'v';
              }
            }
            if(board[idx.row + 1][idx.col] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col});
            }
            // vm.push({row: idx.row + 1, col: idx.col});
            // setMove(true);
          }
          if(idx.row - bp[j].row < 0 && idx.col - bp[j].col < 0 && Math.abs(idx.row - bp[j].row) === Math.abs(idx.col - bp[j].col) && idx.row - 1>=0 && idx.col - 1>=0 && idx.row + 1<board.length && idx.col + 1<board.length && board[idx.row - 1][idx.col - 1] === 0 && board[idx.row + 1][idx.col + 1] !== 0 && board[idx.row + 1][idx.col + 1] !== 'v') {
            let i = idx.row;
            let k = idx.col;
            while (i<bp[j].row && j<bp[j].col) {
              if(board[i][k] === 0 || board[i][k] === 'v' && idx.row - 1 >= 0 && idx.col - 1 >= 0 ) {
                board[idx.row - 1][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col - 1] = 'v';
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row - 1][idx.col - 1] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col - 1});
            }
            // vm.push({row: idx.row - 1, col: idx.col - 1});
            // setMove(true);
          }
          if(idx.row - bp[j].row < 0 && idx.col - bp[j].col > 0 && Math.abs(idx.row - bp[j].row) === Math.abs(idx.col - bp[j].col) && idx.row - 1>=0 && idx.col + 1<board.length && idx.row + 1<board.length && idx.col - 1>=0 && board[idx.row - 1][idx.col + 1] === 0 && board[idx.row + 1][idx.col - 1] !== 0 && board[idx.row + 1][idx.col - 1] !== 'v') {
            let i = idx.row;
            let k = bp[j].col;
            while (i<bp[j].row && j<idx.col) {
              if(board[i][k] === 0 || board[i][k] === 'v' && idx.row - 1 >= 0 && idx.col + 1 < board.length) {
                board[idx.row - 1][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col + 1] = 'v';
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row - 1][idx.col + 1] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col + 1});
            }
            // vm.push({row: idx.row - 1, col: idx.col + 1});
            // setMove(true);
          }
          if(idx.row - bp[j].row > 0 && idx.col - bp[j].col < 0 && Math.abs(idx.row - bp[j].row) === Math.abs(idx.col - bp[j].col) && idx.row + 1<board.length && idx.col - 1>=0 && idx.row - 1>=0 && idx.col + 1<board.length && board[idx.row + 1][idx.col - 1] === 0 && board[idx.row - 1][idx.col + 1] !== 0 && board[idx.row - 1][idx.col + 1] !== 'v') {
            let i = bp[j].row;
            let k = idx.col;
            while (i<idx.row && j<bp[j].col) {
              if(board[i][k] === 0 || board[i][k] === 'v' && idx.row + 1 < board.length && idx.col - 1 >= 0) {
                board[idx.row + 1][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col - 1] = 'v';
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row + 1][idx.col - 1] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col - 1});
            }
            // vm.push({row: idx.row + 1, col: idx.col - 1});
            // setMove(true);
          }
          if(idx.row - bp[j].row > 0 && idx.col - bp[j].col > 0 && Math.abs(idx.row - bp[j].row) === Math.abs(idx.col - bp[j].col) && idx.row + 1<board.length && idx.col + 1<board.length && idx.row - 1>=0 && idx.col - 1>=0 && board[idx.row + 1][idx.col + 1] === 0 && board[idx.row - 1][idx.col - 1] !== 0 && board[idx.row - 1][idx.col - 1] !== 'v') {
            let i = bp[j].row;
            let k = bp[j].col;
            while (i<idx.row && j<idx.col) {
              if(board[i][k] === 0 || board[i][k] === 'v') {
                board[idx.row + 1][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col + 1] = 'v';
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row + 1][idx.col + 1] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col + 1});
            }
            // vm.push({row: idx.row + 1, col: idx.col + 1});
            // setMove(true);
          }
        }
      }

      //updating board state
      setBoard([...board]);

      // storing the valid box indexes
      // for (let i = 0; i < board.length; i++) {
      //   for (let j = 0; j < board.length; j++) {
      //     if (board[i][j] === "v") {
      //       vm.push({ row: i, col: j });
      //     }
      //   }
      // }

      // console.log("valid moves for black :", vm);

      // check if black does have any valid moves else white gets another move
      if (!vm.length) {
        console.log("Since no valid moves for black, opponent gets a move");
        setPlayer("white");
        setMove(false);
      }

      // clearing the arrays
      bp = [];
      wp = [];
    }

    if (player === "white") {
      // clear out the previous valid moves after the last turn
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          if (board[i][j] === "v") {
            board[i][j] = 0;
          }
        }
      }

      //updating the board state
      // setBoard([...board]);

      // find out the piece indexes
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          // finding the black pieces having adjacent blank spaces
          if (
            (i - 1 >= 0 || i + 1 < board.length) &&
            board[i][j] === "b" &&
            ((j + 1 < board.length && board[i][j + 1] === 0) ||
              (j - 1 >= 0 && board[i][j - 1] === 0) ||
              (i + 1 < board.length && board[i + 1][j] === 0) ||
              (i - 1 >= 0 && board[i - 1][j] === 0) ||
              (i - 1 >= 0 && j - 1 >= 0 && board[i - 1][j - 1] === 0) ||
              (i - 1 >= 0 &&
                j + 1 < board.length &&
                board[i - 1][j + 1] === 0) ||
              (i + 1 < board.length &&
                j - 1 >= 0 &&
                board[i + 1][j - 1] === 0) ||
              (i + 1 < board.length &&
                j + 1 < board.length &&
                board[i + 1][j + 1] === 0))
          ) {
            bp.push({ row: i, col: j });
          }
          // finding all the white pieces in the board
          if (board[i][j] === "w") {
            wp.push({ row: i, col: j });
          }
        }
      }

      // check for the valid boxes
      for (let i = 0; i < bp.length; i++) {
        let idx = bp[i];
        for (let j = 0; j < wp.length; j++) {
          if (
            wp[j].row === idx.row &&
            wp[j].col > idx.col &&
            idx.col - 1 >= 0 &&
            idx.col + 1 < board.length &&
            board[idx.row][idx.col - 1] === 0 &&
            board[idx.row][idx.col + 1] !== 0 &&
            board[idx.row][idx.col + 1] !== "v"
          ) {
            for (let i = idx.col; i < wp[j].col; i++) {
              if (
                board[idx.row][i] === 0 ||
                (board[idx.row][i] === "v" && idx.col - 1 >= 0)
              ) {
                board[idx.row][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row][idx.col - 1] = "v";
              }
            }
            if(board[idx.row][idx.col - 1] === 'v') {
              vm.push({row: idx.row, col: idx.col - 1});
            }
          }
          if (
            wp[j].row === idx.row &&
            wp[j].col < idx.col &&
            idx.col + 1 < board.length &&
            idx.col - 1 >= 0 &&
            board[idx.row][idx.col + 1] === 0 &&
            board[idx.row][idx.col - 1] !== 0 &&
            board[idx.row][idx.col - 1] !== "v"
          ) {
            for (let i = wp[j].col; i < idx.col; i++) {
              if (
                board[idx.row][i] === 0 ||
                (board[idx.row][i] === "v" && idx.col + 1 < board.length)
              ) {
                board[idx.row][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row][idx.col + 1] = "v";
              }
            }
            if(board[idx.row][idx.col + 1] === 'v') {
              vm.push({row: idx.row, col: idx.col + 1});
            }
          }
          if (
            wp[j].col === idx.col &&
            wp[j].row > idx.row &&
            idx.row - 1 >= 0 &&
            idx.row + 1 < board.length &&
            board[idx.row - 1][idx.col] === 0 &&
            board[idx.row + 1][idx.col] !== 0 &&
            board[idx.row + 1][idx.col] !== "v"
          ) {
            for (let i = idx.row; i < wp[j].row; i++) {
              if (
                board[i][idx.col] === 0 ||
                (board[i][idx.col] === "v" && idx.row - 1 >= 0)
              ) {
                board[idx.row - 1][idx.col] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col] = "v";
              }
            }
            if(board[idx.row - 1][idx.col] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col});
            }
          }
          if (
            wp[j].col === idx.col &&
            wp[j].row < idx.row &&
            idx.row + 1 < board.length &&
            idx.row - 1 >= 0 &&
            board[idx.row + 1][idx.col] === 0 &&
            board[idx.row - 1][idx.col] !== 0 &&
            board[idx.row - 1][idx.col] !== "v"
          ) {
            for (let i = wp[j].row; i < idx.row; i++) {
              if (
                board[i][idx.col] === 0 ||
                (board[i][idx.col] === "v" && idx.row + 1 < board.length)
              ) {
                board[idx.row + 1][idx.col] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col] = "v";
              }
            }
            if(board[idx.row + 1][idx.col] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col});
            }
          }
          if (
            idx.row - wp[j].row < 0 &&
            idx.col - wp[j].col < 0 &&
            Math.abs(idx.row - wp[j].row) === Math.abs(idx.col - wp[j].col) &&
            idx.row - 1 >= 0 &&
            idx.col - 1 >= 0 &&
            idx.row + 1 < board.length &&
            idx.col + 1 < board.length &&
            board[idx.row - 1][idx.col - 1] === 0 &&
            board[idx.row + 1][idx.col + 1] !== 0 &&
            board[idx.row + 1][idx.col + 1] !== "v"
          ) {
            let i = idx.row;
            let k = idx.col;
            while (i < wp[j].row && j < wp[j].col) {
              if (
                board[i][k] === 0 ||
                (board[i][k] === "v" && idx.row - 1 >= 0 && idx.col - 1 >= 0)
              ) {
                board[idx.row - 1][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col - 1] = "v";
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row - 1][idx.col - 1] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col - 1});
            }
          }
          if (
            idx.row - wp[j].row < 0 &&
            idx.col - wp[j].col > 0 &&
            Math.abs(idx.row - wp[j].row) === Math.abs(idx.col - wp[j].col) &&
            idx.row - 1 >= 0 &&
            idx.col + 1 < board.length &&
            idx.row + 1 < board.length &&
            idx.col - 1 >= 0 &&
            board[idx.row - 1][idx.col + 1] === 0 &&
            board[idx.row + 1][idx.col - 1] !== 0 &&
            board[idx.row + 1][idx.col - 1] !== "v"
          ) {
            let i = idx.row;
            let k = wp[j].col;
            while (i < wp[j].row && j < idx.col) {
              if (
                board[i][k] === 0 ||
                (board[i][k] === "v" &&
                  idx.row - 1 >= 0 &&
                  idx.col + 1 < board.length)
              ) {
                board[idx.row - 1][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row - 1][idx.col + 1] = "v";
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row - 1][idx.col + 1] === 'v') {
              vm.push({row: idx.row - 1, col: idx.col + 1});
            }
          }
          if (
            idx.row - wp[j].row > 0 &&
            idx.col - wp[j].col < 0 &&
            Math.abs(idx.row - wp[j].row) === Math.abs(idx.col - wp[j].col) &&
            idx.row + 1 < board.length &&
            idx.col - 1 >= 0 &&
            idx.row - 1 >= 0 &&
            idx.col + 1 < board.length &&
            board[idx.row + 1][idx.col - 1] === 0 &&
            board[idx.row - 1][idx.col + 1] !== 0 &&
            board[idx.row - 1][idx.col + 1] !== "v"
          ) {
            let i = wp[j].row;
            let k = idx.col;
            while (i < idx.row && k < wp[j].col) {
              if (
                board[i + 1][k] === 0 ||
                (board[i + 1][k] === "v" &&
                  idx.row + 1 < board.length &&
                  idx.col - 1 >= 0)
              ) {
                board[idx.row + 1][idx.col - 1] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col - 1] = "v";
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row + 1][idx.col - 1] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col - 1});
            }
          }
          if (
            idx.row - wp[j].row > 0 &&
            idx.col - wp[j].col > 0 &&
            Math.abs(idx.row - wp[j].row) === Math.abs(idx.col - wp[j].col) &&
            idx.row + 1 < board.length &&
            idx.col + 1 < board.length &&
            idx.row - 1 >= 0 &&
            idx.col - 1 >= 0 &&
            board[idx.row + 1][idx.col + 1] === 0 &&
            board[idx.row - 1][idx.col - 1] !== 0 &&
            board[idx.row - 1][idx.col - 1] !== "v"
          ) {
            let i = wp[j].row;
            let k = wp[j].col;
            while (i < idx.row && j < idx.col) {
              if (
                board[i][k] === 0 ||
                (board[i][k] === "v" &&
                  idx.row + 1 < board.length &&
                  idx.col + 1 < board.length)
              ) {
                board[idx.row + 1][idx.col + 1] = 0;
                break;
              } else {
                board[idx.row + 1][idx.col + 1] = "v";
              }
              i = i + 1;
              k = k + 1;
            }
            if(board[idx.row + 1][idx.col + 1] === 'v') {
              vm.push({row: idx.row + 1, col: idx.col + 1});
            }
          }
        }
      }

      //updating the board state
      setBoard([...board]);

      // storing the valid box indexes
      // for (let i = 0; i < board.length; i++) {
      //   for (let j = 0; j < board.length; j++) {
      //     if (board[i][j] === "v") {
      //       vm.push({ row: i, col: j });
      //     }
      //   }
      // }

      // console.log("valid moves for white :", vm);

      // check if white does have any valid moves else black gets another move
      if (!vm.length) {
        console.log("Since no valid moves for white, opponent gets a move");
        setPlayer("black");
        setMove(true);
      }

      // clearing the arrays
      bp = [];
      wp = [];
    }
  };

  // flipping functions in eight directions
  function flip1(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || col + 1>=board.length) {
        return;
      }
      board[row][col] = "b";
      flip1(row, col + 1, board[row][col + 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || col + 1>=board.length) {
        return;
      }
      board[row][col] = "w";
      flip1(row, col + 1, board[row][col + 1], "w");
    }
  }

  function flip2(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || col - 1 < 0) {
        return;
      }
      board[row][col] = "b";
      flip2(row, col - 1, board[row][col - 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || col - 1 < 0) {
        return;
      }
      board[row][col] = "w";
      flip2(row, col - 1, board[row][col - 1], "w");
    }
  }

  function flip3(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row + 1>=board.length) {
        return;
      }
      board[row][col] = "b";
      flip3(row + 1, col, board[row + 1][col], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row + 1>=board.length) {
        return;
      }
      board[row][col] = "w";
      flip3(row + 1, col, board[row + 1][col], "w");
    }
  }

  function flip4(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row - 1 < 0) {
        return;
      }
      board[row][col] = "b";
      flip4(row - 1, col, board[row - 1][col], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row - 1 < 0) {
        return;
      }
      board[row][col] = "w";
      flip4(row - 1, col, board[row - 1][col], "w");
    }
  }

  function flip5(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row - 1 < 0 || col - 1 < 0) {
        return;
      }
      board[row][col] = "b";
      flip5(row - 1, col - 1, board[row - 1][col - 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row - 1 < 0 || col - 1 < 0) {
        return;
      }
      board[row][col] = "w";
      flip5(row - 1, col - 1, board[row - 1][col - 1], "w");
    }
  }

  function flip6(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row + 1 >=board.length || col - 1 < 0) {
        return;
      }
      board[row][col] = "b";
      flip6(row + 1, col - 1, board[row + 1][col - 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row + 1 >=board.length || col - 1 < 0) {
        return;
      }
      board[row][col] = "w";
      flip6(row + 1, col - 1, board[row + 1][col - 1], "w");
    }
  }

  function flip7(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row - 1 < 0 || col + 1 >= board.length) {
        return;
      }
      board[row][col] = "b";
      flip7(row - 1, col + 1, board[row - 1][col + 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row - 1 < 0 || col + 1 >= board.length) {
        return;
      }
      board[row][col] = "w";
      flip7(row - 1, col + 1, board[row - 1][col + 1], "w");
    }
  }

  function flip8(row, col, item, pl) {
    if (pl === "b") {
      if (item !== "w" || row + 1 >= board.length || col + 1 >= board.length) {
        return;
      }
      board[row][col] = "b";
      flip8(row + 1, col + 1, board[row + 1][col + 1], "b");
    }
    if (pl === "w") {
      if (item !== "b" || row + 1 >= board.length || col + 1 >= board.length) {
        return;
      }
      board[row][col] = "w";
      flip8(row + 1, col + 1, board[row + 1][col + 1], "w");
    }
  }

  // function for placing pieces in valid boxes
  const putPiece = (row, col, item, pl) => {
    // temp arrays
    let bpi = [];
    let wpi = [];

    // black piece turn
    if (item === "v" && player === "black") {
      // finding all the black pieces in the board
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          if (board[i][j] === "b") {
            bpi.push({ row: i, col: j });
          }
        }
      }

      // console.log(bpi);

      // check the adjacent cells for white pieces
      if(col+1<board.length && board[row][col+1] === 'w') {
        console.log("executing flip1");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row === row && bpi[i].col > col && bpi[i].col-1>=0 && board[bpi[i].row][bpi[i].col - 1] !== 0) {
            let flag = true;
            for(let j=col+1; j<bpi[i].col; j++) {
              if(board[row][j] === 0 || board[row][j] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'b';
              flip1(row, col+1, board[row][col+1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(col-1>=0 && board[row][col-1] === 'w') {
        console.log("executing flip2");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row === row && bpi[i].col < col && bpi[i].col+1<board.length && board[bpi[i].row][bpi[i].col + 1] !== 0) {
            let flag = true;
            for(let j=bpi[i].col; j<col; j++) {
              if(board[row][j] === 0 || board[row][j] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'b';
              flip2(row, col-1, board[row][col-1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row+1<board.length && board[row+1][col] === 'w') {
        console.log("executing flip3");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].col === col && bpi[i].row > row && bpi[i].row-1>=0 && board[bpi[i].row - 1][bpi[i].col] !== 0) {
            let flag = true;
            for(let j=row+1; j<bpi[i].row; j++) {
              if(board[j][col] === 0 || board[j][col] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'b';
              flip3(row+1, col, board[row+1][col], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row-1>=0 && board[row-1][col] === 'w') {
        console.log("executing flip4");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].col === col && bpi[i].row < row && bpi[i].row+1<board.length && board[bpi[i].row + 1][bpi[i].col] !== 0) {
            let flag = true;
            for(let j=bpi[i].row; j<row; j++) {
              if(board[j][col] === 0 || board[j][col] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'b';
              flip4(row-1, col, board[row-1][col], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row-1>=0 && col-1>=0 && board[row-1][col-1] === 'w') {
        console.log("executing flip5");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row - row < 0 && bpi[i].col - col < 0 && Math.abs(bpi[i].row - row) === Math.abs(bpi[i].col - col) && bpi[i].row+1<board.length && bpi[i].col + 1<board.length && board[bpi[i].row + 1][bpi[i].col + 1] !== 0) {
            let j = bpi[i].row;
            let k = bpi[i].col;
            let flag = true;
            while(j<row || k<col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j= j+1;
              k= k+1;
            }
            console.log(flag);
            
            if(flag) {
              board[row][col] = 'b';
              flip5(row-1, col-1, board[row-1][col-1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row+1<board.length && col-1>=0 && board[row+1][col-1] === 'w') {
        console.log("executing flip6");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row - row > 0 && bpi[i].col - col < 0 && Math.abs(bpi[i].row - row) === Math.abs(bpi[i].col - col)  && bpi[i].row-1>=0 && bpi[i].col+1<board.length && board[bpi[i].row - 1][bpi[i].col + 1] !== 0) {
            let j = bpi[i].row;
            let k = bpi[i].col;
            let flag = true;
            while(j>row || k<col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j-1;
              k = k+1;
            }
            console.log(flag);
            if(flag) {
              board[row][col] = 'b';
              flip6(row+1, col-1, board[row+1][col-1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row-1>=0 && col+1<board.length && board[row-1][col+1] === 'w') {
        console.log("executing flip7");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row - row < 0 && bpi[i].col - col > 0 && Math.abs(bpi[i].row - row) === Math.abs(bpi[i].col - col) && bpi[i].col-1>=0 && bpi[i].row+1<board.length && board[bpi[i].row + 1][bpi[i].col - 1] !== 0) {
            console.log(bpi[i]);
            let j = bpi[i].row;
            let k = bpi[i].col;
            let flag = true;
            while(j<row || k>col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j+1;
              k = k-1;
            }
            console.log(flag);
            if(flag) {
              board[row][col] = 'b';
              flip7(row-1, col+1, board[row-1][col+1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      if(row+1<board.length && col+1<board.length && board[row+1][col+1] === 'w') {
        console.log("executing flip8");
        for(let i=0; i<bpi.length; i++) {
          if(bpi[i].row - row > 0 && bpi[i].col - col > 0 && Math.abs(bpi[i].row - row) === Math.abs(bpi[i].col - col) && bpi[i].row-1>=0 && bpi[i].col-1>=0 && board[bpi[i].row - 1][bpi[i].col - 1] !== 0) {
            let j = bpi[i].row;
            let k = bpi[i].col;
            let flag = true;
            while(j>row || k>col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j-1;
              k = k-1;
            }
            // console.log(flag);
            if(flag) {
              board[row][col] = 'b';
              flip8(row+1, col+1, board[row+1][col+1], 'b');
            }
            // setBoard([...board]);
          }
        }
      }
      setBoard([...board]);
      setMove(false);
    }

    // white piece turn
    if (item === "v" && player === "white") {
      // finding all the white pieces in the board
      for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board.length; j++) {
          if (board[i][j] === "w") {
            wpi.push({ row: i, col: j });
          }
        }
      }
     
      // check the adjacent cells for black pieces
      if(col+1<board.length && board[row][col+1] === 'b') {
        // console.log("executing flip1");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row === row && wpi[i].col > col && wpi[i].col-1>=0 && board[wpi[i].row][wpi[i].col - 1] !== 0) {
            let flag = true;
            for(let j=col+1; j<wpi[i].col; j++) {
              if(board[row][j] === 0 || board[row][j] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'w';
              flip1(row, col+1, board[row][col+1], 'w');
            }
          }
        }
      }
      if(col-1>=0 && board[row][col-1] === 'b') {
        // console.log("executing flip2");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row === row && wpi[i].col < col && wpi[i].col+1<board.length && board[wpi[i].row][wpi[i].col + 1] !== 0) {
            let flag = true;
            for(let j=wpi[i].col; j<col; j++) {
              if(board[row][j] === 0 || board[row][j] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'w';
              flip2(row, col-1, board[row][col-1], 'w');
            }
          }
        }
      }
      if(row+1<board.length && board[row+1][col] === 'b') {
        // console.log("executing flip3");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].col === col && wpi[i].row > row && wpi[i].row-1>=0 && board[wpi[i].row - 1][wpi[i].col] !== 0) {
            let flag = true;
            for(let j=row+1; j<wpi[i].row; j++) {
              if(board[j][col] === 0 || board[j][col] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'w';
              flip3(row+1, col, board[row+1][col], 'w');
            }
          }
        }
      }
      if(row-1>=0 && board[row-1][col] === 'b') {
        // console.log("executing flip4");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].col === col && wpi[i].row < row && wpi[i].row+1<board.length && board[wpi[i].row + 1][wpi[i].col] !== 0) {
            let flag = true;
            for(let j=wpi[i].row; j<row; j++) {
              if(board[j][col] === 0 || board[j][col] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
            }
            if(flag) {
              board[row][col] = 'w';
              flip4(row-1, col, board[row-1][col], 'w');
            }
          }
        }
      }
      if(row-1>=0 && col-1>=0 && board[row-1][col-1] === 'b') {
        // console.log("executing flip5");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row - row < 0 && wpi[i].col - col < 0 && Math.abs(wpi[i].row - row) === Math.abs(wpi[i].col - col) && wpi[i].row+1<board.length && wpi[i].col + 1<board.length && board[wpi[i].row + 1][wpi[i].col + 1] !== 0) {
            let j = wpi[i].row;
            let k = wpi[i].col;
            let flag = true;
            while(j<row || k<col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j= j+1;
              k= k+1;
            }
            console.log(flag);
            
            if(flag) {
              board[row][col] = 'w';
              flip5(row-1, col-1, board[row-1][col-1], 'w');
            }
          }
        }
      }
      if(row+1<board.length && col-1>=0 && board[row+1][col-1] === 'b') {
        // console.log("executing flip6");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row - row > 0 && wpi[i].col - col < 0 && Math.abs(wpi[i].row - row) === Math.abs(wpi[i].col - col) && wpi[i].row-1>=0 && wpi[i].col+1<board.length && board[wpi[i].row - 1][wpi[i].col + 1] !== 0) {
            let j = wpi[i].row;
            let k = wpi[i].col;
            let flag = true;
            while(j>row || k<col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j-1;
              k = k+1;
            }
            console.log(flag);
            if(flag) {
              board[row][col] = 'w';
              flip6(row+1, col-1, board[row+1][col-1], 'w');
            }
          }
        }
      }
      if(row-1>=0 && col+1<board.length && board[row-1][col+1] === 'b') {
        // console.log("executing flip7");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row - row < 0 && wpi[i].col - col > 0 && Math.abs(wpi[i].row - row) === Math.abs(wpi[i].col - col) && wpi[i].col-1>=0 && wpi[i].row+1<board.length && board[wpi[i].row + 1][wpi[i].col - 1] !== 0) {
            let j = wpi[i].row;
            let k = wpi[i].col;
            let flag = true;
            while(j<row || k>col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j+1;
              k = k-1;
            }
            console.log(flag);
            if(flag) {
              board[row][col] = 'w';
              flip7(row-1, col+1, board[row-1][col+1], 'w');
            }
          }
        }
      }
      if(row+1<board.length && col+1<board.length && board[row+1][col+1] === 'b') {
        // console.log("executing flip8");
        for(let i=0; i<wpi.length; i++) {
          if(wpi[i].row - row > 0 && wpi[i].col - col > 0 && Math.abs(wpi[i].row - row) === Math.abs(wpi[i].col - col) && wpi[i].row-1>=0 && wpi[i].col-1>=0 && board[wpi[i].row - 1][wpi[i].col - 1] !== 0) {
            let j = wpi[i].row;
            let k = wpi[i].col;
            let flag = true;
            while(j>row || k>col) {
              if(board[j][k] === 0 || board[j][k] === 'v') {
                flag = false;
                break;
              } else {
                flag = true;
              }
              j = j-1;
              k = k-1;
            }
            // console.log(flag);
            if(flag) {
              board[row][col] = 'w';
              flip8(row+1, col+1, board[row+1][col+1], 'w');
            }
          }
        }
      }
      setBoard([...board])
      setMove(true);
    }
  };

  const handleClick = () => {
    putPiece(rowIndex, colIndex, item, player);

    //updating player state after each move
    setPlayer((prevPlayer) => (prevPlayer === "black" ? "white" : "black"));
  };

  // check for blank spaces in the board
  function isBlankPresent() {

    console.log(board);

    let flag = true;

    outerLoop:
    for(let i=0; i<board.length; i++) {
      for(let j=0; j<board.length; j++) {
        if(board[i][j] === 0 || board[i][j] === 'v') {
          flag = true;
          break outerLoop;
        } else {
          flag = false;
        }
      }
    }

    // console.log(flag);

    if(flag) {
      return true;
    } else {
      return false;
    }
};

  const checkWinner = () => {
    console.log(board);
    
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board.length; j++) {
        if (board[i][j] === "w") {
          wpc = wpc + 1;
        }
        if (board[i][j] === "b") {
          bpc = bpc + 1;
        }
      }
    }
    if(wpc > bpc) {
      setWinner("White");
    } else if (bpc > wpc) {
      setWinner("Black");
    } else {
      setWinner("draw");
    }
  }

  useEffect(() => {
    // console.log(isBlankPresent());
    // console.log(board);
    
    if (isBlankPresent()) {
      validBox();
    }
    setBlackCount(0);
    setWhiteCount(0);
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board.length; j++) {
        if (board[i][j] === "w") {
          setWhiteCount((prev) => prev + 1);
        }
        if (board[i][j] === "b") {
          setBlackCount((prev) => prev + 1);
        }
      }
    }
  }, [move]);

  useEffect(()=>{
    // console.log(board);
    if (!isBlankPresent()) {
      // console.log(board);
      console.log("no blank spaces present");
      console.log("check winner");

      // checking for winner
      checkWinner();
    }
  },[board, player])
 

  return (
    <>
      <div
        className={
          "h-12 w-12 min-w-12 min-h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex justify-center items-center font-medium cursor-pointer border-2 border-black rounded-md overflow-hidden bg-green-500"
        }
        onClick={handleClick}
      >
        {item === "w" ? <White /> : null}
        {item === "b" ? <Black /> : null}
        {item === "v" ? <ValidMove /> : null}
      </div>
    </>
  );
};

export default Cell;
