-- Users (Linked to Wallet Address)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_address VARCHAR(42) UNIQUE NOT NULL,
  summoner_name VARCHAR(50), -- LoL Name
  summoner_region VARCHAR(10), -- NA1, EUW1, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Teams
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL,
  captain_id UUID REFERENCES users(id),
  is_locked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team Members (Join table)
CREATE TABLE team_members (
  team_id UUID REFERENCES teams(id),
  user_id UUID REFERENCES users(id),
  role VARCHAR(20) DEFAULT 'MEMBER', -- 'CAPTAIN', 'MEMBER'
  PRIMARY KEY (team_id, user_id)
);

-- Tournaments
CREATE TABLE tournaments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  riot_tournament_id VARCHAR(100), -- From Riot API
  status VARCHAR(20) DEFAULT 'OPEN', -- 'OPEN', 'IN_PROGRESS', 'COMPLETED'
  entry_fee_usdc DECIMAL(10, 2) DEFAULT 5.00,
  prize_pool_usdc DECIMAL(10, 2),
  start_time TIMESTAMP WITH TIME ZONE
);

-- Matches (Linked to Riot Games)
CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id UUID REFERENCES tournaments(id),
  riot_game_id VARCHAR(100), -- From Riot Webhook
  team_a_id UUID REFERENCES teams(id),
  team_b_id UUID REFERENCES teams(id),
  winner_team_id UUID REFERENCES teams(id),
  status VARCHAR(20) DEFAULT 'PENDING', -- 'PLAYED', 'DISPUTED'
  metadata JSONB -- Store full Riot match JSON here for audit
);
