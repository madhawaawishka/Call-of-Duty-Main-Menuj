"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import warzone from "@/public/warzone.jpg"
import coldwar from "@/public/coldwar.jpg"

interface GameOption {
  id: string
  title: string
  subtitle: string
  backgroundImage: string
  buttonText: string
  buttonVariant: "default" | "secondary" | "destructive"
}

const gameOptions: GameOption[] = [
  {
    id: "coldwar",
    title: "CALL OF DUTY",
    subtitle: "BLACK OPS\nCOLD WAR",
    backgroundImage: "/blackops1.jpg",
    buttonText: "PURCHASE",
    buttonVariant: "destructive",
  },
  {
    id: "warzone",
    title: "CALL OF DUTY",
    subtitle: "WARZONE",
    backgroundImage: "/coldwar.jpg",
    buttonText: "PLAY",
    buttonVariant: "default",
  },
  {
    id: "mw",
    title: "CALL OF DUTY",
    subtitle: "Modern Warfare",
    backgroundImage: "/mw3.jpg",
    buttonText: "PURCHASE",
    buttonVariant: "destructive",
  },

]

export default function GameMenu() {
  const [selectedGame, setSelectedGame] = useState<string>("warzone")

  const handleGameSelect = (gameId: string) => {
    setSelectedGame(gameId)
  }

  const handleGameClick = (gameId: string) => {
    console.log(`Selected game: ${gameId}`)
    // Add your game selection logic here
  }

  return (
    <div className="flex h-screen w-full">
      {gameOptions.map((game) => {
        const isSelected = selectedGame === game.id
        const isNotSelected = selectedGame !== game.id && selectedGame !== ""

        return (
          <div
            key={game.id}
            className={`relative flex-1 cursor-pointer transition-all duration-500 ease-in-out ${
              isSelected ? "flex-[2] brightness-100" : isNotSelected ? "flex-[0.8] brightness-50" : "brightness-75"
            }`}
            onMouseEnter={() => handleGameSelect(game.id)}
            onClick={() => handleGameClick(game.id)}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${game.backgroundImage})` }}
            />

            {/* Dark Overlay */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                isSelected ? "bg-black/20" : "bg-black/60"
              }`}
            />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center p-8 text-center">
              <div
                className={`transition-all duration-500 ${
                  isSelected ? "scale-110 opacity-100" : "scale-95 opacity-70"
                }`}
              >
                {/* Game Title */}
                <h1 className="mb-2 text-sm font-bold tracking-wider text-gray-300 md:text-base">{game.title}</h1>

                {/* Game Subtitle */}
                <h2 className="mb-8 whitespace-pre-line text-3xl font-black tracking-wider text-white md:text-4xl lg:text-5xl">
                  {game.subtitle}
                </h2>

                {/* Action Button */}
                {isSelected && (
                  <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
                    <Button
                      variant={game.buttonVariant}
                      size="lg"
                      className={`px-8 py-3 text-sm font-bold tracking-widest transition-all hover:scale-105 ${
                        game.buttonVariant === "destructive"
                          ? "bg-yellow-500 text-black hover:bg-yellow-400"
                          : "bg-white text-black hover:bg-gray-200"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleGameClick(game.id)
                      }}
                    >
                      {game.buttonText}
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Selection Indicator */}
            {isSelected && <div className="absolute bottom-0 left-1/2 h-1 w-16 -translate-x-1/2 bg-white" />}
          </div>
        )
      })}
    </div>

  )
}
