
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import {
  Star,
  GitFork,
  Users,
  BookOpen,
  MapPin,
  Link as LinkIcon,
} from "lucide-react";
import { CalendarDays } from "lucide-react";

export default function ProfileCard({ userData }) {

  const joinedDate = new Date(userData.created_at).toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );
 
  return (
    <div className="z-20 w-full sm:min-w-6xl max-w-6xl rounded border border-white/10 bg-black p-6 md:p-10 text-white shadow-2xl">

      {/* Profile Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex  gap-5">
          <Image
            src={userData.avatar_url}
            width={90}
            height={90}
            className="rounded border border-white/10"
            alt={`${userData.login}'s avatar`}
          />

          <div className="">
            <h2 className="text-2xl font-bold tracking-tight">
              {userData.name || userData.login}
            </h2>


            {userData.bio && (
              <p className="mt-3 max-w-md text-sm text-gray-400">
                {userData.bio}
              </p>
            )}
          </div>
        </div>

        <Link
          href={userData.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
        >
          <FaGithub size={19} />
          View Profile
        </Link>
      </div>

      {/* Additional Info */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-400">
        {userData.location && (
          <span className="flex items-center gap-2">
            <MapPin size={15} />
            {userData.location}
          </span>
        )}

        {userData.blog && (
          <a
            href={userData.blog.startsWith("http") ? userData.blog : `https://${userData.blog}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition hover:text-white"
          >
            <LinkIcon size={15} />
            {userData.blog}
          </a>
        )}
        
        {userData.location && (
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-emerald-400" />
              {userData.location}
            </span>
          )}

        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          Joined {joinedDate} 
        </span>
      </div>


{/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10 text-sm text-start">
          <div className="">
            <p className="text-white/40 mb-1">Stars</p>
            <p className="text-white/90">{}</p>
          </div>
          <div className="">
            <p className="text-white/40 mb-1">Repositories</p>
            <p className="text-white/90 uppercase">
              {userData.public_repos}
            </p>
          </div>
          <div className="">
            <p className="text-white/40 mb-1">Total Forks</p>
            <p className="text-white/90">
              {userData.forks_count}
            </p>
          </div>
          <div className="">
            <p className="text-white/40 mb-1">Followers</p>
            <p className="text-white/90">
              {userData.followers}
            </p>
          </div>
        </div>


    </div>
  );
}
