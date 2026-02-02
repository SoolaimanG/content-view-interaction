import { useState } from "react";
import { Button } from "./components/ui/button";
import { LayoutGrid, List } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "./lib/utils";

const music_data = [
  {
    coverUrl: "/asake-remember.jpg",
    name: "Remember",
    musicTimeLength: "3:20",
    artistName: "Asake",
  },
  {
    coverUrl: "/giveon-mud.jpg",
    name: "MUD",
    musicTimeLength: "2:13",
    artistName: "Giveon",
  },
];

function App() {
  const [active, setActive] = useState<"list" | "card">("list");

  return (
    <div className="w-screen h-screen flex items-center justify-center md:max-w-xl mx-auto p-4 flex-col gap-8">
      {/* The Content List Header */}
      <div className="flex items-center gap-2.5 w-full place-content-start">
        <Button
          variant={active === "list" ? "default" : "secondary"}
          onClick={() => {
            setActive("list");
          }}
          className="rounded-full cursor-pointer"
        >
          <List />
          List View
        </Button>
        <Button
          variant={active === "card" ? "default" : "secondary"}
          onClick={() => {
            setActive("card");
          }}
          className="rounded-full cursor-pointer"
        >
          <LayoutGrid />
          Card View
        </Button>
      </div>

      {/* The Content List */}
      <motion.div
        className={cn("w-full", {
          "flex flex-col gap-5": active === "list",
          "grid grid-cols-2 gap-3": active === "card",
        })}
      >
        {music_data.map((music, idx) => (
          <motion.div
            layout
            key={idx}
            className={cn({
              "flex items-center gap-5": active === "list",
              grid: active === "card",
            })}
          >
            <motion.img
              layout
              src={music.coverUrl}
              alt={music.name}
              className={cn(" rounded-md", {
                "md:size-16 size-14": active === "list",
                "w-full": active === "card",
              })}
            />
            <div className="w-full flex flex-col">
              <div className="w-full flex items-center justify-between">
                <h2 className="font-bold text-lg">{music.name}</h2>
                <span
                  className={cn("text-muted-foreground font-semibold", {
                    hidden: active === "card",
                    flex: active === "list",
                  })}
                >
                  {music.musicTimeLength}
                </span>
              </div>
              <motion.div
                layout
                className={cn("flex items-center justify-between")}
              >
                <motion.p layout>{music.artistName}</motion.p>
                <span
                  className={cn("text-muted-foreground font-semibold", {
                    hidden: active === "list",
                    flex: active === "card",
                  })}
                >
                  {music.musicTimeLength}
                </span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default App;
