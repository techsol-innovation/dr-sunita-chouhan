// Real reviews from Dr. Sunita Chouhan's Google Business Profile.
// Text is copied word for word from Google; only the reviewer's surname is
// shortened to an initial. Update by hand from the listing (sort: Newest),
// until the Business Profile API is connected.

export const GOOGLE_PLACE_ID = "ChIJOQt5VKQCYzkRaoEQh14FnQg";
export const GOOGLE_REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`;
export const GOOGLE_WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

/** Overall rating as shown on Google. Checked on 14 Dec 2026. */
export const GOOGLE_RATING = { rating: 4.8, count: 146, checkedOn: "2026-12-14" };

export interface GoogleReview {
  author: string;
  rating: number;
  /** Month the review was posted (Google shows only relative dates). */
  month: string;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "Kapil K.",
    rating: 5,
    month: "Dec 2026",
    text: "We are truly grateful to Dr. Sunita Chouhan Mam for her excellent care and guidance throughout my wife's pregnancy and delivery.\nBeing doctors ourselves, we truly appreciate her clinical expertise, compassionate approach, patience, and dedication. She made us feel comfortable, confident, and well-supported at every step. Thank you for making this special experience so memorable for our family. 🤎🙏\nHighly recommended!🌸",
  },
  {
    author: "Utkarsha R.",
    rating: 5,
    month: "Dec 2026",
    text: "I had a very positive experience with Dr. Sunita Chauhan. She is highly professional, knowledgeable, compassionate, and patient in her approach. She listens carefully to concerns, explains the medical condition and treatment options clearly, and provides the right guidance with care and confidence.\n\nHer supportive nature and dedication towards her patients make a real difference. I truly appreciate her kindness, attention, and commitment to patient care.\n\nHighly recommended! Thank you, Doctor, for your excellent care and support.",
  },
  {
    author: "Vishal T.",
    rating: 5,
    month: "Nov 2026",
    text: "I am extremely thankful to the doctor (Dr Sunita Chouhan) for successfully performing my wife's ovarian cyst surgery. The doctor was very professional, caring, and supportive throughout the treatment. They explained everything clearly and made us feel comfortable and confident at every step.",
  },
  {
    author: "Deepak K.",
    rating: 5,
    month: "Oct 2026",
    text: "We had a very positive experience with Dr. Sunita Chouhan, Obstetrician & Gynaecologist at Dhirubhai Ambani Hospital. She listened to our concerns very patiently and explained everything clearly, which gave us a lot of confidence and reassurance.\n\nShe performed my wife’s surgery very efficiently and professionally, and we are extremely satisfied with the care and treatment we received. Her calm approach, expertise, and compassionate nature truly made a difference during a difficult time.\n\nWe are sincerely thankful to Dr. Sunita Chouhan for her excellent treatment and care. Highly recommended!",
  },
  {
    author: "Suchitra A.",
    rating: 5,
    month: "Dec 2026",
    text: "Best gynaecologist in indore.... Very polite and humble...",
  },
  {
    author: "Anup P.",
    rating: 5,
    month: "Oct 2026",
    text: "I had a very good experience with Dr. Sunita Chouhan and the hospital team. The overall atmosphere of the hospital was clean, peaceful, and comfortable.\n\nThe staff was polite, supportive, and cooperative throughout the visit. They were attentive to patients and responded to queries patiently. The overall service was well-organized and satisfactory, which made the experience smooth and comfortable.\n\nI especially appreciate Dr. Sunita Chouhan’s professional approach, kind behavior, and the way she explains everything clearly. Her caring and reassuring nature makes patients feel comfortable and confident.\n\nOverall, I am very satisfied with the doctor, staff, hospital environment, and services. I would definitely recommend Dr. Sunita Chouhan to others looking for caring and professional medical support.\n\nThank you to Dr. Sunita Chouhan and the entire hospital team for the excellent care and support.",
  },
];
