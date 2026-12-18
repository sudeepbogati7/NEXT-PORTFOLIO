// Every photo in the gallery, grouped by album. Width/height are the source file
// dimensions so next/image can reserve space before the photo loads.

export const albums = [
    { id: "college", name: "College Days" },
    { id: "family", name: "Family Moments" },
    { id: "friends", name: "Friends & Fun" },
    { id: "high-school", name: "High School Memories" },
    { id: "travel", name: "Travel Adventures" },
] as const

export type AlbumId = (typeof albums)[number]["id"]

export interface Photo {
    id: string
    album: AlbumId
    src: string
    alt: string
    caption: string
    width: number
    height: number
}

export const photos: Photo[] = [
    { id: "college-1", album: "college", src: "/gallery/college/ascol.png", alt: "ASCOL Campus", caption: "My college journey at ASCOL", width: 1695, height: 1271 },
    { id: "college-2", album: "college", src: "/gallery/college/sunrise.png", alt: "ASCOL Campus", caption: "Morning from Lainchaur", width: 714, height: 1270 },
    { id: "college-3", album: "college", src: "/gallery/college/footshall-time.png", alt: "Football Time", caption: "Sports and recreation during college", width: 953, height: 1271 },
    { id: "college-4", album: "college", src: "/gallery/college/welcome-program.png", alt: "Welcome Program", caption: "College welcome ceremony", width: 1600, height: 1066 },
    { id: "college-5", album: "college", src: "/gallery/college/basketball.png", alt: "Basketball Time", caption: "Sports and recreation during college", width: 608, height: 1081 },
    { id: "college-6", album: "college", src: "/gallery/college/gnome-asia.png", alt: "GNOME Asia", caption: "Tech conference participation", width: 953, height: 1271 },
    { id: "family-1", album: "family", src: "/gallery/family/dad-mom.png", alt: "Parents", caption: "With my loving parents", width: 715, height: 1271 },
    { id: "family-2", album: "family", src: "/gallery/family/dada.png", alt: "Father", caption: "Special moments with dad", width: 2260, height: 1271 },
    { id: "family-3", album: "family", src: "/gallery/family/dads.png", alt: "Father", caption: "More precious moments with dad", width: 1600, height: 1066 },
    { id: "family-4", album: "family", src: "/gallery/family/dashain-2023.png", alt: "Dashain 2023", caption: "Festival celebrations 2023", width: 1600, height: 1200 },
    { id: "family-5", album: "family", src: "/gallery/family/mom.png", alt: "Mother", caption: "Precious time with mom", width: 848, height: 1271 },
    { id: "family-6", album: "family", src: "/gallery/family/sis-grandmother.png", alt: "Sister & Grandmother", caption: "Family generations together", width: 715, height: 1271 },
    { id: "family-7", album: "family", src: "/gallery/family/wed.png", alt: "Wedding", caption: "Family wedding celebration", width: 1600, height: 1066 },
    { id: "family-8", album: "family", src: "/gallery/family/weddings.png", alt: "Wedding Ceremony", caption: "Beautiful wedding moments", width: 1600, height: 1066 },
    { id: "friends-1", album: "friends", src: "/gallery/friends-and-fun/dhaapdam-hike.png", alt: "Dhaapdam Hike", caption: "Adventure with friends at Dhaapdam", width: 1599, height: 1200 },
    { id: "friends-2", album: "friends", src: "/gallery/friends-and-fun/exam-center.png", alt: "Exam Center", caption: "Study sessions with friends", width: 953, height: 1271 },
    { id: "friends-3", album: "friends", src: "/gallery/friends-and-fun/greentick.png", alt: "Green Tick", caption: "Just a lunch break", width: 2260, height: 1271 },
    { id: "friends-4", album: "friends", src: "/gallery/friends-and-fun/gtn.png", alt: "Good Times", caption: "Moments with office friends", width: 2260, height: 1271 },
    { id: "friends-5", album: "friends", src: "/gallery/friends-and-fun/hiking.png", alt: "Hiking", caption: "Hiking adventures with friends", width: 715, height: 1271 },
    { id: "friends-6", album: "friends", src: "/gallery/friends-and-fun/janakpur.png", alt: "Janakpur", caption: "Trip to Janakpur", width: 2260, height: 1271 },
    { id: "friends-7", album: "friends", src: "/gallery/friends-and-fun/okhreni-hike.png", alt: "Okhreni Hike", caption: "Exploring Okhreni with friends", width: 2260, height: 1271 },
    { id: "friends-8", album: "friends", src: "/gallery/friends-and-fun/phulchowki-hike.png", alt: "Phulchowki Hike", caption: "Phulchowki hiking expedition", width: 953, height: 1271 },
    { id: "high-school-1", album: "high-school", src: "/gallery/high-school/end-of-hs.png", alt: "End of High School", caption: "High school graduation", width: 1024, height: 768 },
    { id: "high-school-2", album: "high-school", src: "/gallery/high-school/end.png", alt: "School End", caption: "Final days of school", width: 768, height: 1024 },
    { id: "high-school-3", album: "high-school", src: "/gallery/high-school/high-school-friends.png", alt: "High School Friends", caption: "Memorable times with classmates", width: 1600, height: 1200 },
    { id: "high-school-4", album: "high-school", src: "/gallery/high-school/high-school.png", alt: "High School", caption: "School days memories", width: 1600, height: 1200 },
    { id: "high-school-5", album: "high-school", src: "/gallery/high-school/hs-friends.png", alt: "HS Friends", caption: "Best friends from school", width: 1024, height: 768 },
    { id: "high-school-6", album: "high-school", src: "/gallery/high-school/kabilas-resort.png", alt: "Kabilas Resort", caption: "School trip to Kabilas Resort", width: 1600, height: 1200 },
    { id: "high-school-7", album: "high-school", src: "/gallery/high-school/sauraha-chitwan.png", alt: "Sauraha Chitwan", caption: "Educational trip to Chitwan", width: 1994, height: 1271 },
    { id: "high-school-8", album: "high-school", src: "/gallery/high-school/sungavians.png", alt: "Sungavians", caption: "School group activities", width: 1024, height: 874 },
    { id: "travel-1", album: "travel", src: "/gallery/travel-and-adventures/chisapani2.png", alt: "Chisapani 2", caption: "Another view of Chisapani", width: 1200, height: 1253 },
    { id: "travel-2", album: "travel", src: "/gallery/travel-and-adventures/dhapdam-hike2.png", alt: "Dhapdam Hike", caption: "Hiking trails in Dhapdam", width: 1600, height: 1168 },
    { id: "travel-3", album: "travel", src: "/gallery/travel-and-adventures/jamacho-hike.png", alt: "Jamacho Hike", caption: "Adventure at Jamacho hill", width: 715, height: 1271 },
    { id: "travel-4", album: "travel", src: "/gallery/travel-and-adventures/janakpur2.png", alt: "Janakpur 2", caption: "Exploring Ram Janaki Mandir, Janakpur", width: 1695, height: 1271 },
    { id: "travel-5", album: "travel", src: "/gallery/travel-and-adventures/kakani.png", alt: "Kakani", caption: "Scenic beauty of Kakani", width: 953, height: 1271 },
    { id: "travel-6", album: "travel", src: "/gallery/travel-and-adventures/nagarkot.png", alt: "Nagarkot", caption: "Evening at Nagarkot", width: 953, height: 1271 },
    { id: "travel-7", album: "travel", src: "/gallery/travel-and-adventures/sundarijal.png", alt: "Sundarijal", caption: "Okhreni Chaur", width: 715, height: 1271 },
]
