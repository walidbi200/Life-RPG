# Life RPG System - Epic Edition

A gamified personal productivity and habit-tracking web application that transforms daily habits, quests, and goals into an RPG-style experience.

## 🎮 Features

- **Character Progression**: Level up, earn EXP, and manage stats (Discipline, Knowledge, IT Skills, Fitness, Wealth)
- **Habit Tracking**: Track daily and weekly habits with streak counting
- **Quest System**: Complete daily, weekly, and monthly quests for rewards
- **Boss Battles**: Face major life challenges and goals
- **Achievements**: Unlock achievements based on milestones
- **Reward Shop**: Spend earned gold on rewards
- **Real-time Updates**: Live synchronization with Supabase database
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom RPG theme
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with Google OAuth
- **State Management**: Zustand
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd life-rpg
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Copy `env.example` to `.env.local` and fill in your Supabase credentials

4. **Set up the database**
   Run the following SQL in your Supabase SQL editor:

   ```sql
   -- Users table
   CREATE TABLE users (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     email TEXT NOT NULL,
     name TEXT NOT NULL,
     level INTEGER DEFAULT 1,
     exp INTEGER DEFAULT 0,
     gold INTEGER DEFAULT 600,
     health INTEGER DEFAULT 3,
     energy INTEGER DEFAULT 100,
     stats JSONB DEFAULT '{"discipline": 1, "knowledge": 1, "it_skills": 1, "fitness": 1, "wealth": 1}'::jsonb,
     avatar_url TEXT,
     motto TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Habits table
   CREATE TABLE habits (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     type TEXT CHECK (type IN ('good', 'bad')) NOT NULL,
     exp_impact INTEGER NOT NULL,
     frequency TEXT CHECK (frequency IN ('daily', 'weekly')) NOT NULL,
     streak INTEGER DEFAULT 0,
     last_completed_date TIMESTAMP WITH TIME ZONE,
     completed_today BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Quests table
   CREATE TABLE quests (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     type TEXT CHECK (type IN ('daily', 'weekly', 'monthly')) NOT NULL,
     exp_reward INTEGER NOT NULL,
     gold_reward INTEGER NOT NULL,
     completed BOOLEAN DEFAULT FALSE,
     due_date TIMESTAMP WITH TIME ZONE NOT NULL,
     streak INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Bosses table
   CREATE TABLE bosses (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     goal_description TEXT NOT NULL,
     exp_reward INTEGER NOT NULL,
     gold_reward INTEGER NOT NULL,
     completed BOOLEAN DEFAULT FALSE,
     progress INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Achievements table
   CREATE TABLE achievements (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     description TEXT NOT NULL,
     unlocked BOOLEAN DEFAULT FALSE,
     exp_bonus INTEGER NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Rewards table
   CREATE TABLE rewards (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     cost INTEGER NOT NULL,
     description TEXT NOT NULL,
     purchased BOOLEAN DEFAULT FALSE,
     quantity INTEGER DEFAULT 1,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Completion logs table
   CREATE TABLE completion_logs (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
     date DATE NOT NULL,
     related_id UUID NOT NULL,
     related_type TEXT CHECK (related_type IN ('habit', 'quest')) NOT NULL,
     completed BOOLEAN NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
   ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
   ALTER TABLE bosses ENABLE ROW LEVEL SECURITY;
   ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
   ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
   ALTER TABLE completion_logs ENABLE ROW LEVEL SECURITY;

   -- Create RLS policies
   CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid() = id);
   CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);
   CREATE POLICY "Users can insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);

   CREATE POLICY "Users can view own habits" ON habits FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can update own habits" ON habits FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own habits" ON habits FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can delete own habits" ON habits FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own quests" ON quests FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can update own quests" ON quests FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own quests" ON quests FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can delete own quests" ON quests FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own bosses" ON bosses FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can update own bosses" ON bosses FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own bosses" ON bosses FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can delete own bosses" ON bosses FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own achievements" ON achievements FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can update own achievements" ON achievements FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own achievements" ON achievements FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can delete own achievements" ON achievements FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own rewards" ON rewards FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can update own rewards" ON rewards FOR UPDATE USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own rewards" ON rewards FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can delete own rewards" ON rewards FOR DELETE USING (auth.uid() = user_id);

   CREATE POLICY "Users can view own logs" ON completion_logs FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can insert own logs" ON completion_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

   -- Create function to handle user creation
   CREATE OR REPLACE FUNCTION handle_new_user()
   RETURNS TRIGGER AS $$
   BEGIN
     INSERT INTO users (id, email, name)
     VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', 'Adventurer'));
     RETURN NEW;
   END;
   $$ LANGUAGE plpgsql SECURITY DEFINER;

   -- Create trigger for new user creation
   CREATE TRIGGER on_auth_user_created
     AFTER INSERT ON auth.users
     FOR EACH ROW EXECUTE FUNCTION handle_new_user();
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Game Mechanics

### Character Progression
- **Level**: `floor(total EXP / 100) + 1`
- **EXP Sources**: Habits, Quests, Achievements, Boss Battles
- **Stats**: Discipline, Knowledge, IT Skills, Fitness, Wealth (1-10 scale)

### Health & Energy
- **Health**: 3 hearts, affected by bad habits
- **Energy**: Percentage based on daily task completion

### Currency
- **Gold**: Earned through quests and achievements
- **Currency**: MAD (Moroccan Dirham) as specified in PRD

## 🎨 Customization

### Themes
The app uses a custom RPG theme with:
- Medieval fonts (Cinzel, Crimson Text)
- RPG color palette (gold, silver, bronze, health red, energy green)
- Custom animations and hover effects

### Default Data
The app automatically creates default data for new users:
- **Habits**: Morning routine, German study, workout, oversleeping
- **Quests**: Daily German lesson, weekly client acquisition, monthly earnings goal
- **Bosses**: Cashflow Beast, Procrastination Demon, Ausbildung Offer
- **Achievements**: First Steps, Streak Master, Gold Collector
- **Rewards**: Gaming session, tech gear, weekend trip

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app directory
├── components/          # React components
├── lib/                 # Utilities and configurations
└── types/              # TypeScript type definitions
```

### Key Components
- `Dashboard`: Main application layout
- `CharacterSheet`: Detailed character information
- `HabitsSection`: Habit tracking interface
- `Navigation`: App navigation and routing
- `KingdomMap`: Visual game area navigation

### State Management
Uses Zustand for global state management with:
- User data and authentication
- Game data (habits, quests, bosses, etc.)
- UI state and navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by gamification principles and RPG mechanics
- Built with modern web technologies for optimal performance
- Designed for personal productivity and habit formation

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the code comments
- Review the PRD for detailed requirements

---

**Happy adventuring! May your quests be epic and your habits be strong! 🗡️⚔️🛡️**
