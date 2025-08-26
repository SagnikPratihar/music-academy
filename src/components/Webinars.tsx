"use client";
import { HoverEffect } from "./ui/card-hover-effect";
import Link from "next/link";

const featuredWebinars = [
    {
    title: "Mastering Classical Piano Techniques",
    description: "A live session with our piano maestro covering advanced classical techniques, hand coordination, and practice routines.",
    link: "https://musicacademy.com/webinars/classical-piano"
  },
  {
    title: "Introduction to Music Production",
    description: "Learn the basics of music production using industry-standard tools like Logic Pro and Ableton Live.",
    link: "https://musicacademy.com/webinars/music-production"
  },
  {
    title: "Vocal Training for Beginners",
    description: "A beginner-friendly webinar focusing on breath control, pitch correction, and vocal warm-up exercises.",
    link: "https://musicacademy.com/webinars/vocal-training"
  },
  {
    title: "Jazz Improvisation Workshop",
    description: "Discover the art of improvisation with jazz scales, chord progressions, and live performance tips.",
    link: "https://musicacademy.com/webinars/jazz-improvisation"
  },
  {
    title: "Guitar Fingerstyle Techniques",
    description: "Learn modern and classical fingerstyle patterns to enhance your acoustic guitar performance.",
    link: "https://musicacademy.com/webinars/guitar-fingerstyle"
  }
]

export default function TestimonialCards() {
  return (
    <>
      <div className="py-12 bg-gray-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
              FEATURED WEBINARS
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
              Enhance Your Musical Journey
            </p>
          </div>
        </div>
        <div className="px-10">
            <HoverEffect items={featuredWebinars}/>
        </div>
        <div className="text-center">
            <Link href="/"  className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200">
            All Webinars</Link>
        </div>
      </div>
    </>
  );
}
