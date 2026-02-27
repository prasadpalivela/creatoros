import Link from "next/link";
import { ArrowRight, Sparkles, Target, TrendingUp, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold gradient-text">CreatorOS</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/explore" className="text-slate-600 hover:text-blue-600 transition-colors">
              Explore
            </Link>
            <Link href="/pricing" className="text-slate-600 hover:text-blue-600 transition-colors">
              Pricing
            </Link>
            <Link href="/about" className="text-slate-600 hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-slate-600 hover:text-blue-600 transition-colors">
              Contact
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <button className="px-4 py-2 text-slate-600 hover:text-blue-600 transition-colors">
                Sign In
              </button>
            </Link>
            <Link href="/signup">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all hover:scale-105">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6 text-sm font-medium">
            🚀 AI-Powered Content Creation Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
            AI Operating System for Content Creators
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Generate scripts, hooks, growth strategies, and competitor analysis using advanced AI.
            Scale your content creation with the power of artificial intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl text-lg font-semibold hover:scale-105 transition-all shadow-lg">
                Start Creating Free
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </button>
            </Link>
            <Link href="/explore">
              <button className="px-8 py-4 border-2 border-slate-200 rounded-xl text-lg font-semibold hover:bg-slate-50 transition-colors">
                Explore Features
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful AI Tools</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Everything you need to create, optimize, and grow your content strategy
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Script Generator */}
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Script Generator</h3>
              <p className="text-slate-600 text-sm">
                Create engaging video scripts in minutes with AI-powered content generation
              </p>
            </div>

            {/* Hook Analyzer */}
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hook Analyzer</h3>
              <p className="text-slate-600 text-sm">
                Optimize your video hooks with AI analysis and improvement suggestions
              </p>
            </div>

            {/* Competitor Analysis */}
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Competitor Analysis</h3>
              <p className="text-slate-600 text-sm">
                Analyze competitors and discover winning content strategies
              </p>
            </div>

            {/* Growth Strategy */}
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Growth Strategy</h3>
              <p className="text-slate-600 text-sm">
                Get personalized growth plans to scale your content creation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-slate-900">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">10K+</div>
              <div className="text-slate-400">Active Creators</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">500K+</div>
              <div className="text-slate-400">Scripts Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-slate-400">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-slate-400">AI Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-violet-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Transform Your Content Creation?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are using CreatorOS to scale their content strategy
          </p>
          <Link href="/signup">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl text-lg font-semibold hover:scale-105 transition-all shadow-lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5 inline" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900 text-white">
        <div className="container mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Sparkles className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">CreatorOS</span>
          </div>
          <div className="text-center text-slate-400">
            <p>&copy; 2024 CreatorOS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
