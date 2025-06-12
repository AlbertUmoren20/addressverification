import React, { useState, createContext, useContext } from "react";
import MyProSidebar from "./MyProSidebar";

const SidebarContext = createContext();

export const MyProSidebarProvider = ({ children }) => {
  const [sidebarRTL, setSidebarRTL] = useState(false);
  const [sidebarBackgroundColor, setSidebarBackgroundColor] = useState(undefined);
  const [sidebarImage, setSidebarImage] = useState(undefined);

  return (
    <SidebarContext.Provider
      value={{
        sidebarBackgroundColor,
        sidebarImage,
        sidebarRTL,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: sidebarRTL ? "row-reverse" : "row",
        }}
      >
        <MyProSidebar />
        {children}
      </div>
    </SidebarContext.Provider>
  );
};

export const useSidebarContext = () => useContext(SidebarContext);
