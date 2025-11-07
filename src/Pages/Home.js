import React from "react";
import Left from "../components/Left/Left";
import Center from "../components/Center/Center";
import Right from "../components/Right/Right";
import "../App.css";

export default function Home() {
  return (
    <div className="main-container">
      <Left />
      <Center />
      <Right />
    </div>
  );
}
