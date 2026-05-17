import { useState, useEffect } from 'react'
import { products, type Product } from './lib/products'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'
import { Check } from 'lucide-react'

function App() {
  const [loading, setLoading] = useState(true)
  const [productsList, setProductsList] = useState<Product[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        setProductsList(data)
      } catch (error) {
        setProductsList(products)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const handleGetStarted = async (productSlug: string) => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productSlug })
      })
      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
    }
  }

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CQ</span>
              </div>
              <span className="font-bold text-gray-900">CateringQuote</span>
            </div>
            <Button onClick={scrollToPricing} variant="default" size="sm">
              Get Instant Access
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 bg-orange-500/20 text-orange-400 border-orange-500/30">
            For Catering Businesses & Food Entrepreneurs
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Turn Inquiries Into
            <br />
            <span className="text-orange-400">Professional Quotes</span>
            <br />
            in Under 15 Minutes
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            The complete system for catering businesses to create accurate, profitable quotes
            fast — with templates, calculators, scripts, and checklists that close more clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={scrollToPricing} size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
              Get Your Quote System
            </Button>
            <Button variant="outline" size="lg" className="border-slate-600 text-white hover:bg-slate-800" onClick={() => document.getElementById('whats-inside')?.scrollIntoView({ behavior: 'smooth' })}>
              See What's Inside
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-8 bg-slate-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-slate-900">10+</div>
              <div className="text-sm text-slate-600">Premium Templates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">47+</div>
              <div className="text-sm text-slate-600">Pages of Content</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">15 min</div>
              <div className="text-sm text-slate-600">To Complete a Quote</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">100%</div>
              <div className="text-sm text-slate-600">Editable & Printable</div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section id="whats-inside" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Quote Smarter
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              10 professional tools that work together as a complete system
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📋', title: 'Catering Intake Form', desc: 'Capture all client details in one place. Never miss critical event information again.' },
              { icon: '💰', title: 'Per-Person Pricing Worksheet', desc: 'Calculate food costs, labor, and markup to ensure profitable quotes every time.' },
              { icon: '🍽️', title: 'Add-On Pricing Menu', desc: 'Premium beverages, extra stations, equipment rentals — price it all strategically.' },
              { icon: '🚚', title: 'Delivery Fee Calculator', desc: 'Distance-based pricing that covers your costs and values your time.' },
              { icon: '📧', title: 'Quote Email Template', desc: 'Professional, persuasive email that gets clients to say "yes" faster.' },
              { icon: '📜', title: 'Deposit Policy Wording', desc: 'Protect your business with clear, professional payment terms.' },
              { icon: '✅', title: 'Event Confirmation Checklist', desc: 'Never miss a setup detail. Verify every element before event day.' },
              { icon: '📈', title: 'Upsell Script', desc: 'Word-for-word scripts to increase average order value on every inquiry.' },
              { icon: '📝', title: 'Invoice Prep Checklist', desc: 'Get paid faster with complete, accurate invoices.' },
              { icon: '📞', title: 'Follow-Up Sequence', desc: 'Automated touchpoints that convert hesitant prospects into clients.' },
            ].map((item, i) => (
              <Card key={i} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{item.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Caterers Love This System
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Save 2+ Hours', desc: 'Cut quote time from 45-60 minutes down to under 15.' },
              { title: 'Never Underprice', desc: 'Calculate proper costs and margins every quote.' },
              { title: 'Close More Deals', desc: 'Professional templates that build trust and confidence.' },
              { title: 'Reduce Stress', desc: 'Checklists ensure nothing falls through the cracks.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Who Is This For?</h2>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">🏪</div>
                <h3 className="font-semibold text-lg mb-2">Start-up Caterers</h3>
                <p className="text-slate-600">Just starting out and need professional tools to compete with established businesses.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">🚀</div>
                <h3 className="font-semibold text-lg mb-2">Growing Food Businesses</h3>
                <p className="text-slate-600">Getting too many inquiries to handle manually — need systems that scale.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl mb-4">👨‍🍳</div>
                <h3 className="font-semibold text-lg mb-2">Freelance Chefs</h3>
                <p className="text-slate-600">Personal chefs and pop-up operators who need simple, professional quoting.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What Caterers Are Saying</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "This system saved me at least 10 hours per week on quotes alone. My clients love how professional everything looks.", name: "Maria S.", role: "Corporate Caterer", rating: 5 },
              { quote: "I was constantly underpricing because I didn't know how to calculate my true costs. Now I'm actually profitable.", name: "James K.", role: "Wedding Caterer", rating: 5 },
              { quote: "The intake form alone is worth the price. No more back-and-forth asking basic questions.", name: "Sarah L.", role: "Private Chef", rating: 5 },
            ].map((t, i) => (
              <Card key={i} className="bg-white">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <span key={j} className="text-orange-400">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 mb-4">"{t.quote}"</p>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-slate-600">
              Choose the package that fits your needs
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-slate-100 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {productsList.map((product, index) => (
                <div
                  key={product.id}
                  className={`relative bg-white rounded-2xl border-2 ${product.featured ? 'border-orange-500 shadow-xl scale-105' : 'border-gray-200'} p-8`}
                >
                  {product.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-orange-500 text-white px-4 py-1">Most Popular</Badge>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${product.featured ? 'bg-orange-100' : 'bg-slate-100'}`}>
                      {index === 0 && <span className="text-2xl">🚀</span>}
                      {index === 1 && <span className="text-2xl">👑</span>}
                      {index === 2 && <span className="text-2xl">🏢</span>}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                    <p className="text-slate-600 mt-2">{product.description}</p>
                  </div>

                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-slate-900">
                      ${(product.price / 100).toFixed(0)}
                    </div>
                    <div className="text-slate-500">one-time payment</div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 ${product.featured ? 'text-orange-500' : 'text-green-500'}`} />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${product.featured ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'}`}
                    onClick={() => handleGetStarted(product.slug)}
                  >
                    Get {product.name}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "How do I receive the product?", a: "After purchase, you'll receive an instant download link. The PDF is ready to use immediately — just customize with your business name and you're ready to go." },
              { q: "Can I use this for multiple catering businesses?", a: "The Professional tier is for one business. The Agency tier includes commercial rights allowing you to use it for multiple clients or even resell it." },
              { q: "Do I need design skills to use these templates?", a: "Not at all! The templates are designed to look professional right out of the box. Just fill in your information and print or send as PDF." },
              { q: "Is this a subscription or one-time payment?", a: "One-time payment. You get lifetime access to the templates and any future updates to your tier." },
              { q: "What if I need help or have questions?", a: "Professional tier includes email support. Agency tier includes priority support and access to our community for questions." },
            ].map((faq, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Catering Business?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of caterers who save time, make more money, and look more professional.
          </p>
          <Button onClick={scrollToPricing} size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2026 CateringQuote System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App