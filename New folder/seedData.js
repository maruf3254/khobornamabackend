
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import User from './models/User.js';
import News from './models/News.js';
import Comment from './models/Comment.js';

dotenv.config();

// ========================================
// NEWS CATEGORIES
// ========================================

export const categories = [
  'national',
  'politics',
  'economy',
  'international',
  'country',
  'sports',
  'religion',
  'health',
  'video',
  'column',
  'feature',
  'opinion',
  'literature',
  'law',
  'others'
];

// ========================================
// SAMPLE NEWS (BANGLA)
// ========================================

const sampleNews = [
  {
    title: 'বাংলাদেশের ডিজিটাল অর্থনীতি শক্তিশালী করতে নতুন উদ্যোগ',
    content: `
      <p>বাংলাদেশের ডিজিটাল অর্থনীতিকে আরও শক্তিশালী করতে প্রযুক্তি, উদ্ভাবন ও কর্মসংস্থানভিত্তিক বিভিন্ন উদ্যোগ গ্রহণের পরিকল্পনা করা হচ্ছে। এসব উদ্যোগের মাধ্যমে দেশের তরুণ জনগোষ্ঠীকে প্রযুক্তিনির্ভর অর্থনীতিতে সম্পৃক্ত করার ওপর গুরুত্ব দেওয়া হচ্ছে।</p>
      <p>বিশেষজ্ঞদের মতে, ডিজিটাল অবকাঠামোর উন্নয়ন, তথ্যপ্রযুক্তি শিক্ষার প্রসার এবং নতুন উদ্যোক্তা তৈরির মাধ্যমে দেশের অর্থনীতিতে ইতিবাচক পরিবর্তন আনা সম্ভব।</p>
      <p>প্রযুক্তি বিশ্লেষকরা মনে করছেন, কৃত্রিম বুদ্ধিমত্তা, ফ্রিল্যান্সিং ও সফটওয়্যার খাত বাংলাদেশের ভবিষ্যৎ অর্থনীতিতে গুরুত্বপূর্ণ ভূমিকা রাখবে।</p>
      <p>সংশ্লিষ্ট উদ্যোগগুলো বাস্তবায়িত হলে তরুণদের জন্য নতুন কর্মসংস্থানের সুযোগ তৈরি হবে বলে আশা করা হচ্ছে।</p>
    `,
    summary: 'প্রযুক্তি, উদ্ভাবন ও কর্মসংস্থান বৃদ্ধির মাধ্যমে বাংলাদেশের ডিজিটাল অর্থনীতি শক্তিশালী করার উদ্যোগ নেওয়া হচ্ছে।',
    category: 'economy',
    tags: ['প্রযুক্তি', 'ডিজিটাল অর্থনীতি', 'কৃত্রিম বুদ্ধিমত্তা', 'উদ্ভাবন'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    status: 'published',
    isFeatured: true,
    views: 1250
  },

  {
    title: 'দেশের অর্থনীতিতে ইতিবাচক পরিবর্তনের প্রত্যাশা',
    content: `
      <p>দেশের অর্থনৈতিক পরিস্থিতি উন্নয়নে নতুন পরিকল্পনা গ্রহণের ওপর গুরুত্ব দিচ্ছেন অর্থনীতিবিদরা। বিনিয়োগ বৃদ্ধি, কর্মসংস্থান সৃষ্টি এবং বাজারব্যবস্থায় স্থিতিশীলতা ফিরিয়ে আনাকে প্রধান লক্ষ্য হিসেবে দেখা হচ্ছে।</p>
      <p>বিশেষজ্ঞদের মতে, উৎপাদনশীল খাতে বিনিয়োগ বাড়ানো গেলে দেশের সামগ্রিক অর্থনৈতিক প্রবৃদ্ধি ত্বরান্বিত হতে পারে।</p>
      <p>ব্যবসায়ী প্রতিনিধিরা বলছেন, বিনিয়োগবান্ধব পরিবেশ নিশ্চিত করা গেলে দেশি-বিদেশি বিনিয়োগকারীদের আগ্রহ বাড়বে।</p>
      <p>সংশ্লিষ্টরা আশা করছেন, পরিকল্পিত অর্থনৈতিক উদ্যোগের মাধ্যমে আগামী দিনে দেশের অর্থনীতিতে ইতিবাচক পরিবর্তন আসবে।</p>
    `,
    summary: 'বিনিয়োগ বৃদ্ধি, কর্মসংস্থান সৃষ্টি ও বাজারে স্থিতিশীলতা ফেরানোর মাধ্যমে অর্থনৈতিক উন্নয়নের প্রত্যাশা।',
    category: 'economy',
    tags: ['অর্থনীতি', 'ব্যবসা', 'বিনিয়োগ', 'কর্মসংস্থান'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    status: 'published',
    isFeatured: true,
    views: 890
  },

  {
    title: 'নবায়নযোগ্য জ্বালানি উৎপাদনে নতুন সম্ভাবনা',
    content: `
      <p>পরিবেশবান্ধব জ্বালানি উৎপাদনে সৌরশক্তি ও অন্যান্য নবায়নযোগ্য শক্তির ব্যবহার বাড়ানোর ওপর গুরুত্ব দেওয়া হচ্ছে। গবেষকরা মনে করছেন, আধুনিক প্রযুক্তির ব্যবহার বিদ্যুৎ উৎপাদনের খরচ কমাতে গুরুত্বপূর্ণ ভূমিকা রাখতে পারে।</p>
      <p>বিশেষ করে সৌরবিদ্যুৎ উৎপাদনে নতুন প্রযুক্তি ব্যবহারের মাধ্যমে আগের তুলনায় আরও বেশি বিদ্যুৎ উৎপাদনের সম্ভাবনা তৈরি হয়েছে।</p>
      <p>জ্বালানি বিশেষজ্ঞদের মতে, নবায়নযোগ্য শক্তির ব্যবহার বাড়ানো গেলে জীবাশ্ম জ্বালানির ওপর নির্ভরতা কমবে।</p>
      <p>পরিবেশ সুরক্ষা ও টেকসই উন্নয়নের জন্য এ ধরনের উদ্যোগ গুরুত্বপূর্ণ বলে মনে করছেন সংশ্লিষ্টরা।</p>
    `,
    summary: 'সৌরশক্তিসহ নবায়নযোগ্য জ্বালানির ব্যবহার বাড়িয়ে পরিবেশবান্ধব বিদ্যুৎ উৎপাদনের নতুন সম্ভাবনা তৈরি হচ্ছে।',
    category: 'feature',
    tags: ['বিজ্ঞান', 'সৌরশক্তি', 'জ্বালানি', 'পরিবেশ'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    status: 'published',
    isFeatured: true,
    views: 2100
  },

  {
    title: 'আন্তর্জাতিক ক্রীড়াঙ্গনে বাংলাদেশের নতুন সাফল্য',
    content: `
      <p>আন্তর্জাতিক ক্রীড়াঙ্গনে বাংলাদেশের খেলোয়াড়দের সাফল্য দেশের ক্রীড়াপ্রেমীদের মধ্যে নতুন আশার সঞ্চার করেছে। সাম্প্রতিক প্রতিযোগিতাগুলোতে খেলোয়াড়দের ধারাবাহিক পারফরম্যান্স প্রশংসিত হচ্ছে।</p>
      <p>ক্রীড়া বিশ্লেষকদের মতে, নিয়মিত প্রশিক্ষণ, আধুনিক সুযোগ-সুবিধা এবং পরিকল্পিত প্রস্তুতি নিশ্চিত করা গেলে আন্তর্জাতিক পর্যায়ে আরও ভালো ফলাফল অর্জন সম্ভব।</p>
      <p>খেলোয়াড় ও সংশ্লিষ্ট কর্মকর্তারা ভবিষ্যতে আরও ভালো পারফরম্যান্সের প্রত্যাশা করছেন।</p>
      <p>তরুণদের খেলাধুলায় আগ্রহী করে তুলতে তৃণমূল পর্যায়ে ক্রীড়া কার্যক্রম বাড়ানোর প্রয়োজনীয়তার কথাও জানিয়েছেন বিশেষজ্ঞরা।</p>
    `,
    summary: 'আন্তর্জাতিক ক্রীড়াঙ্গনে বাংলাদেশের খেলোয়াড়দের সাফল্যে নতুন প্রত্যাশা তৈরি হয়েছে।',
    category: 'sports',
    tags: ['খেলাধুলা', 'বাংলাদেশ', 'ক্রিকেট', 'ক্রীড়া'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 3500
  },

  {
    title: 'গ্রামীণ স্বাস্থ্যসেবার উন্নয়নে নতুন পরিকল্পনা',
    content: `
      <p>গ্রামীণ জনগোষ্ঠীর জন্য সহজলভ্য ও মানসম্মত স্বাস্থ্যসেবা নিশ্চিত করতে নতুন পরিকল্পনা গ্রহণের ওপর গুরুত্ব দেওয়া হচ্ছে। প্রত্যন্ত অঞ্চলে চিকিৎসাসেবা পৌঁছে দিতে ভ্রাম্যমাণ চিকিৎসাকেন্দ্র এবং টেলিমেডিসিন সেবা সম্প্রসারণের প্রস্তাব করা হয়েছে।</p>
      <p>স্বাস্থ্য বিশেষজ্ঞদের মতে, উপজেলা ও ইউনিয়ন পর্যায়ে স্বাস্থ্যসেবার অবকাঠামো উন্নত করা গেলে সাধারণ মানুষের চিকিৎসা গ্রহণ সহজ হবে।</p>
      <p>এ ছাড়া প্রয়োজনীয় চিকিৎসক, নার্স ও স্বাস্থ্যকর্মী নিয়োগের বিষয়টিও গুরুত্ব পাচ্ছে।</p>
      <p>সংশ্লিষ্টরা মনে করছেন, পরিকল্পনাগুলো বাস্তবায়িত হলে গ্রামীণ স্বাস্থ্যসেবার মান আরও উন্নত হবে।</p>
    `,
    summary: 'প্রত্যন্ত অঞ্চলে চিকিৎসাসেবা পৌঁছে দিতে ভ্রাম্যমাণ চিকিৎসাকেন্দ্র ও টেলিমেডিসিন সম্প্রসারণের পরিকল্পনা।',
    category: 'health',
    tags: ['স্বাস্থ্য', 'চিকিৎসা', 'গ্রামীণ স্বাস্থ্যসেবা', 'টেলিমেডিসিন'],
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 670
  },

  {
    title: 'দেশীয় চলচ্চিত্রে নতুন সম্ভাবনা তৈরি হচ্ছে',
    content: `
      <p>দেশীয় চলচ্চিত্র শিল্পে নতুন নির্মাতা, অভিনয়শিল্পী ও প্রযুক্তিনির্ভর নির্মাণশৈলীর আগমনে নতুন সম্ভাবনা তৈরি হচ্ছে। দর্শকদের রুচি ও চাহিদার সঙ্গে সামঞ্জস্য রেখে চলচ্চিত্র নির্মাণের প্রবণতা বাড়ছে।</p>
      <p>চলচ্চিত্র সংশ্লিষ্টদের মতে, ভালো গল্প, মানসম্মত চিত্রনাট্য এবং আধুনিক প্রযুক্তির ব্যবহার দেশীয় চলচ্চিত্রকে আরও সমৃদ্ধ করতে পারে।</p>
      <p>নতুন প্রজন্মের নির্মাতারা বিভিন্ন ধরনের গল্প নিয়ে কাজ করছেন। এতে চলচ্চিত্রের বিষয়বৈচিত্র্য বাড়ছে।</p>
      <p>সংশ্লিষ্টরা আশা করছেন, যথাযথ পৃষ্ঠপোষকতা পেলে দেশীয় চলচ্চিত্র আন্তর্জাতিক বাজারেও ভালো অবস্থান তৈরি করতে পারবে।</p>
    `,
    summary: 'নতুন নির্মাতা, আধুনিক প্রযুক্তি ও বৈচিত্র্যময় গল্পে দেশীয় চলচ্চিত্র শিল্পে নতুন সম্ভাবনা তৈরি হচ্ছে।',
    category: 'feature',
    tags: ['বিনোদন', 'চলচ্চিত্র', 'বাংলা সিনেমা', 'সংস্কৃতি'],
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 1800
  },

  {
    title: 'জলবায়ু পরিবর্তন মোকাবিলায় আন্তর্জাতিক উদ্যোগ',
    content: `
      <p>জলবায়ু পরিবর্তনের বিরূপ প্রভাব মোকাবিলায় আন্তর্জাতিক সহযোগিতা বাড়ানোর আহ্বান জানিয়েছেন পরিবেশ বিশেষজ্ঞরা। বৈশ্বিক উষ্ণতা, সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি এবং প্রাকৃতিক দুর্যোগের ঝুঁকি মোকাবিলায় কার্যকর পদক্ষেপ গ্রহণের ওপর গুরুত্ব দেওয়া হচ্ছে।</p>
      <p>বিশেষজ্ঞদের মতে, কার্বন নিঃসরণ কমানো এবং নবায়নযোগ্য জ্বালানির ব্যবহার বাড়ানো এখন সময়ের দাবি।</p>
      <p>জলবায়ু ঝুঁকিতে থাকা দেশগুলোর জন্য আর্থিক ও প্রযুক্তিগত সহায়তা নিশ্চিত করার বিষয়টিও আলোচনায় এসেছে।</p>
      <p>পরিবেশ রক্ষায় সরকার, বেসরকারি প্রতিষ্ঠান এবং সাধারণ মানুষের সম্মিলিত উদ্যোগ প্রয়োজন বলে মনে করছেন সংশ্লিষ্টরা।</p>
    `,
    summary: 'জলবায়ু পরিবর্তনের প্রভাব মোকাবিলায় কার্বন নিঃসরণ কমানো ও আন্তর্জাতিক সহযোগিতা বাড়ানোর আহ্বান।',
    category: 'international',
    tags: ['জলবায়ু', 'পরিবেশ', 'আন্তর্জাতিক', 'কার্বন নিঃসরণ'],
    image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 980
  },

  {
    title: 'নগরজীবনে সবুজায়নে নতুন উদ্যোগ',
    content: `
      <p>নগর এলাকায় পরিবেশের ভারসাম্য রক্ষা এবং বাসযোগ্য পরিবেশ গড়ে তুলতে সবুজায়ন কার্যক্রম জোরদার করার উদ্যোগ নেওয়া হয়েছে। অব্যবহৃত জায়গায় গাছ লাগানো, ছাদবাগান তৈরি এবং জনসচেতনতা বাড়ানোর ওপর গুরুত্ব দেওয়া হচ্ছে।</p>
      <p>পরিবেশবিদদের মতে, নগর এলাকায় গাছের সংখ্যা বাড়ানো গেলে তাপমাত্রা নিয়ন্ত্রণ, বায়ুদূষণ কমানো এবং জীববৈচিত্র্য সংরক্ষণে ইতিবাচক প্রভাব পড়বে।</p>
      <p>স্থানীয় বাসিন্দা ও স্বেচ্ছাসেবীদের অংশগ্রহণে বিভিন্ন এলাকায় বৃক্ষরোপণ কার্যক্রম পরিচালিত হচ্ছে।</p>
      <p>নগরকে আরও পরিচ্ছন্ন ও বাসযোগ্য করতে এ ধরনের উদ্যোগ অব্যাহত রাখার আহ্বান জানিয়েছেন সংশ্লিষ্টরা।</p>
    `,
    summary: 'নগর পরিবেশ উন্নয়নে বৃক্ষরোপণ, ছাদবাগান ও জনসচেতনতা বৃদ্ধির উদ্যোগ নেওয়া হচ্ছে।',
    category: 'national',
    tags: ['স্থানীয়', 'পরিবেশ', 'বৃক্ষরোপণ', 'নগরায়ণ'],
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 450
  },

  {
    title: 'নির্বাচন সামনে রেখে রাজনৈতিক অঙ্গনে আলোচনা',
    content: `
      <p>আগামী নির্বাচনকে সামনে রেখে দেশের রাজনৈতিক অঙ্গনে বিভিন্ন বিষয়ে আলোচনা ও তৎপরতা বাড়ছে। রাজনৈতিক দলগুলো নিজেদের অবস্থান তুলে ধরার পাশাপাশি সাংগঠনিক কার্যক্রম জোরদার করছে।</p>
      <p>রাজনৈতিক বিশ্লেষকদের মতে, নির্বাচনকে কেন্দ্র করে অর্থনীতি, কর্মসংস্থান, শিক্ষা, স্বাস্থ্য ও অবকাঠামো উন্নয়ন গুরুত্বপূর্ণ আলোচ্য বিষয় হয়ে উঠতে পারে।</p>
      <p>সাধারণ ভোটারদের প্রত্যাশা, নির্বাচনী পরিবেশ হবে শান্তিপূর্ণ, অংশগ্রহণমূলক ও গ্রহণযোগ্য।</p>
      <p>রাজনৈতিক স্থিতিশীলতা ও গণতান্ত্রিক প্রক্রিয়া শক্তিশালী করার ওপর গুরুত্ব দিচ্ছেন সংশ্লিষ্টরা।</p>
    `,
    summary: 'নির্বাচনকে সামনে রেখে রাজনৈতিক দলগুলোর তৎপরতা ও বিভিন্ন গুরুত্বপূর্ণ বিষয়ে আলোচনা বাড়ছে।',
    category: 'politics',
    tags: ['রাজনীতি', 'নির্বাচন', 'গণতন্ত্র', 'রাজনৈতিক দল'],
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80',
    status: 'published',
    isFeatured: false,
    views: 1200
  },

  {
    title: 'নতুন প্রযুক্তিপণ্য বাজারে আনার প্রস্তুতি চলছে',
    content: `
      <p>প্রযুক্তি বাজারে নতুন একটি পণ্য আনার প্রস্তুতি নিচ্ছে একটি প্রতিষ্ঠান। পণ্যটির নকশা, ব্যবহারযোগ্যতা এবং আধুনিক সুবিধা নিয়ে কাজ চলছে।</p>
      <p>প্রতিষ্ঠানটির পক্ষ থেকে জানানো হয়েছে, পণ্যটির বিভিন্ন বৈশিষ্ট্য ও মূল্য সম্পর্কে বিস্তারিত তথ্য পরবর্তী সময়ে প্রকাশ করা হবে।</p>
    `,
    summary: 'নতুন প্রযুক্তিপণ্য বাজারে আনার প্রস্তুতি চলছে। বিস্তারিত তথ্য শিগগিরই প্রকাশ করা হবে।',
    category: 'others',
    tags: ['প্রযুক্তি', 'নতুন পণ্য', 'উদ্ভাবন'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    status: 'draft',
    isFeatured: false,
    views: 0
  }
];

// ========================================
// SAMPLE COMMENTS
// ========================================

const sampleComments = [
  {
    content: 'খুবই তথ্যবহুল একটি প্রতিবেদন। এমন সংবাদ আরও পড়তে চাই।',
    newsIndex: 0
  },
  {
    content: 'প্রযুক্তি খাতে বাংলাদেশের এগিয়ে যাওয়া সত্যিই আশাব্যঞ্জক।',
    newsIndex: 0
  },
  {
    content: 'দেশের অর্থনৈতিক পরিস্থিতি নিয়ে গুরুত্বপূর্ণ আলোচনা।',
    newsIndex: 1
  },
  {
    content: 'পরিবেশবান্ধব জ্বালানি নিয়ে আরও বিস্তারিত জানতে চাই।',
    newsIndex: 2
  },
  {
    content: 'বাংলাদেশের খেলাধুলার উন্নয়নে এ ধরনের উদ্যোগ প্রয়োজন।',
    newsIndex: 3
  },
  {
    content: 'গ্রামীণ স্বাস্থ্যসেবার উন্নয়ন অত্যন্ত জরুরি।',
    newsIndex: 4
  }
];

// ========================================
// DATABASE SEED FUNCTION
// ========================================

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB connection successful');

    // Validate categories before inserting
    const invalidNews = sampleNews.filter(
      news => !categories.includes(news.category)
    );

    if (invalidNews.length > 0) {
      throw new Error(
        `Invalid categories found: ${invalidNews.map(n => n.category).join(', ')}`
      );
    }

    // Delete previous news and comments
    console.log('Deleting old news and comments...');

    await News.deleteMany({});
    await Comment.deleteMany({});

    // Find or create admin
    let admin = await User.findOne({
      email: 'admin@news.com'
    });

    if (!admin) {
      admin = await User.create({
        name: 'প্রশাসক',
        email: 'admin@news.com',
        password: 'admin123',
        role: 'admin'
      });

      console.log('Admin account created');
    }

    // Find or create test user
    let testUser = await User.findOne({
      email: 'user@news.com'
    });

    if (!testUser) {
      testUser = await User.create({
        name: 'রহিম আহমেদ',
        email: 'user@news.com',
        password: 'user123',
        role: 'user'
      });

      console.log('Test user created');
    }

    // Create news
    console.log('Creating sample news...');

    const createdNews = [];

    for (const newsItem of sampleNews) {
      const news = await News.create({
        ...newsItem,
        author: admin._id,

        publishedAt:
          newsItem.status === 'published'
            ? new Date(
              Date.now() -
              Math.random() * 7 * 24 * 60 * 60 * 1000
            )
            : null,

        likes:
          newsItem.status === 'published'
            ? [testUser._id]
            : [],

        likesCount:
          newsItem.status === 'published'
            ? 1
            : 0
      });

      createdNews.push(news);
    }

    console.log(`Created ${createdNews.length} news items`);

    // Create comments
    console.log('Creating comments...');

    for (const commentData of sampleComments) {
      await Comment.create({
        content: commentData.content,
        news: createdNews[commentData.newsIndex]._id,
        user: testUser._id
      });
    }

    console.log(`Created ${sampleComments.length} comments`);

    // Add favorite news
    testUser.favorites = createdNews
      .slice(0, 3)
      .map(news => news._id);

    await testUser.save();

    console.log('Favorite news added');

    // Final statistics
    const publishedCount = createdNews.filter(
      news => news.status === 'published'
    ).length;

    const draftCount = createdNews.filter(
      news => news.status === 'draft'
    ).length;

    // Category statistics
    const categoryStats = categories.map(category => ({
      category,
      count: createdNews.filter(
        news => news.category === category
      ).length
    }));

    console.log('\n========================================');
    console.log('DATABASE SEEDED SUCCESSFULLY');
    console.log('========================================');

    console.log('\nAdmin Login:');
    console.log('Email: admin@news.com');
    console.log('Password: admin123');

    console.log('\nTest User Login:');
    console.log('Email: user@news.com');
    console.log('Password: user123');

    console.log('\nNews Statistics:');
    console.log(`Published News: ${publishedCount}`);
    console.log(`Draft News: ${draftCount}`);
    console.log(`Total Comments: ${sampleComments.length}`);

    console.log('\nCategory Statistics:');

    categoryStats.forEach(item => {
      console.log(`${item.category}: ${item.count}`);
    });

    console.log('\n========================================');

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error('Database seeding failed:', error);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
