import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#reviews" className="text-gray-300 hover:text-white transition-colors">
            Reviews
          </a>
        </div>
      </nav>

      {/* Hero Section with Background Video */}
      <main className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-b from-gray-900/50 via-gray-900/70 to-gray-950 absolute z-10"></div>
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            onError={(e) => {
              // Hide video if it fails to load
              e.currentTarget.style.display = "none"
            }}
          >
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              type="video/mp4"
            />
          </video>
          {/* Animated background fallback */}
          <div className="w-full h-full bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-gray-900 animate-pulse"></div>
        </div>

        <div className="relative z-20">
          <div className="mb-8 px-4 py-2 bg-blue-600/20 text-blue-300 border border-blue-600/30 rounded-full text-sm font-medium backdrop-blur-sm">
            NEW WITH HD QUALITY EXPORTS
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-balance leading-tight">
            Download Your{" "}
            <span className="text-blue-400">
              Roblox
              <br />
              Avatar
            </span>
          </h1>

          <p className="text-lg text-gray-300 mb-12 max-w-lg text-balance leading-relaxed">
            Save your Roblox avatar in high quality with a single click. Perfect for thumbnails, social media, or
            keeping memories of your favorite avatars.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-medium">
              Download Avatar
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-400 text-white hover:bg-white/10 px-8 py-4 text-lg font-medium bg-white/5 backdrop-blur-sm flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
              How It Works
            </Button>
          </div>
        </div>
      </main>

      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">HD Quality</h3>
              <p className="text-gray-400">Export your avatar in high definition quality for the best results.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Lightning Fast</h3>
              <p className="text-gray-400">Download your avatar instantly with our optimized processing system.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">100% Safe</h3>
              <p className="text-gray-400">Secure and private - we never store your personal information.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Enter Username</h3>
              <p className="text-gray-400">Simply enter your Roblox username in the search field above.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Click Download</h3>
              <p className="text-gray-400">Hit the download button and we'll process your avatar instantly.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Get Your Avatar</h3>
              <p className="text-gray-400">Download your high-quality avatar image ready to use anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">What Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  JD
                </div>
                <div>
                  <h4 className="font-semibold">John_Doe123</h4>
                  <div className="flex text-yellow-400 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-300">
                "Amazing quality! Perfect for my YouTube thumbnails. Super fast and easy to use."
              </p>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  RG
                </div>
                <div>
                  <h4 className="font-semibold">RobloxGamer2024</h4>
                  <div className="flex text-yellow-400 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-300">
                "Finally found a reliable avatar downloader. The HD quality is incredible!"
              </p>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  AP
                </div>
                <div>
                  <h4 className="font-semibold">AvatarPro</h4>
                  <div className="flex text-yellow-400 text-sm">★★★★★</div>
                </div>
              </div>
              <p className="text-gray-300">
                "Love how simple it is. Just enter username and download. Exactly what I needed!"
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <span className="text-xl font-bold">RobloxModeler</span>
          </div>
          <p className="text-gray-400 mb-6">Download your Roblox avatar in HD quality</p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* YouTube Video - Bottom Right */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/6yTayBWeUd0"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="block"
          ></iframe>
        </div>
      </div>
    </div>
  )
}
