export interface RedditPost {
  id: string;
  title: string;
  author: string;
  score: number;
  num_comments: number;
  created_utc: number;
  subreddit: string;
  selftext: string;
  url: string;
  thumbnail: string;
  is_video: boolean;
  permalink: string;
  domain: string;
  over_18: boolean;
  stickied: boolean;
}

export interface RedditResponse {
  data: {
    children: Array<{
      data: RedditPost;
    }>;
    after: string | null;
    before: string | null;
  };
}

