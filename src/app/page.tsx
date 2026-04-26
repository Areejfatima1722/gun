"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const bgImage =
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470";

  return (
    <div className="bg-green-100 text-green-900 min-h-screen">
      <nav className="flex justify-between p-4 bg-green-700 text-white">
        <h1>Travel</h1>
        <div className="space-x-4">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page === "home" && (
        <div
          className="h-[70vh] flex flex-col justify-center items-center bg-cover"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <h1 className="text-4xl font-bold">Explore Nature</h1>
          <p>Discover beautiful places</p>
        </div>
      )}

      {page === "about" && (
        <div className="p-6 text-center">
          <p>We guide you to amazing destinations</p>
        </div>
      )}

      {page === "contact" && (
        <div className="p-6 text-center">
          <p>Contact:af172256@gmail.com </p>
        </div>
      )}

      <footer className="text-center p-4 bg-green-700 text-white">
        © 2026
      </footer>
    </div>
  );
}