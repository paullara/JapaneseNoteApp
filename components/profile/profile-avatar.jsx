"use client";

import { useState } from "react";

export default function ProfileAvatar({ image, name, email }) {
  const [imageFailed, setImageFailed] = useState(false);

  const initial = (name || email || "U")[0].toUpperCase();

  if (!image || imageFailed) {
    return (
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
        {initial}
      </div>
    );
  }

  return (
    <img
      src={image}
      alt="Profile"
      className="h-9 w-9 rounded-full object-cover"
      onError={(event) => {
        console.error("Image failed to load:", image);
        console.error("Image element:", event.currentTarget);
        setImageFailed(true);
      }}
      onLoad={() => {
        console.log("Profile image loaded successfully");
      }}
    />
  );
}
