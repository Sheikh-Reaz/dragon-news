import React from "react";
import { Outlet } from "react-router";
import Header from "../Components/Header";
import LatestNews from "../Components/LatestNews";
import Navbar from "../Components/Navbar";
import LeftAside from "../Components/HomeLayout/LeftAside";
import RightAside from "../Components/HomeLayout/RightAside";
import Loading from "../Components/Pages/Loading";

const HomeLayout = () => {
  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <section className="w-11/12 mx-auto my-3" >
        <LatestNews></LatestNews>
      </section>
      <nav  className="w-11/12 mx-auto my-3">
        <Navbar  ></Navbar>
      </nav>                                
      <main className="w-11/12 mx-auto my-3 gap-5 grid md:grid-cols-12 " >
        <aside className="md:col-span-3 md:sticky top-0 h-fit " >
            <LeftAside></LeftAside>
        </aside>
        <section className="main md:col-span-6 ">
          
        <Outlet></Outlet>
        </section>
        <aside className="md:col-span-3  sticky top-0 h-fit" > <RightAside></RightAside> </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
