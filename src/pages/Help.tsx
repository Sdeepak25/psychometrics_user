import PublicLayout from "@/components/layout/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, BookOpen, MessageCircle, Video, FileText } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Learn the basics of using ExamExpress",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Watch step-by-step guides",
  },
  {
    icon: FileText,
    title: "Documentation",
    description: "Detailed feature documentation",
  },
  {
    icon: MessageCircle,
    title: "Contact Support",
    description: "Get help from our team",
  },
];

const faqs = [
  {
    question: "How do I get started with ExamExpress?",
    answer: "Simply create an account, complete your profile setup, and you can start taking mock tests right away. Your performance data will be automatically analyzed and presented in your dashboard.",
  },
  {
    question: "What types of exams does ExamExpress support?",
    answer: "ExamExpress currently supports preparation for NEET, JEE Main, JEE Advanced, and various other competitive exams. We're continuously adding support for more exams.",
  },
  {
    question: "How accurate are the analytics?",
    answer: "Our analytics are based on your actual test performance data and use advanced algorithms to identify patterns and trends. The more tests you take, the more accurate and personalized your insights become.",
  },
  {
    question: "Can I export my performance reports?",
    answer: "Yes! Pro members can export detailed PDF reports of their performance analytics, including subject-wise breakdowns, trend analysis, and personalized recommendations.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use industry-standard encryption to protect your data. Your personal information and test results are never shared with third parties without your consent.",
  },
  {
    question: "How can I upgrade to Pro?",
    answer: "You can upgrade to Pro from your account settings. Pro membership unlocks advanced analytics, unlimited test history, and premium features like AI-powered study recommendations.",
  },
];

const Help = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Help <span className="text-gradient">Center</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Find answers to common questions and learn how to get the most out of ExamExpress.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Card key={category.title} variant="interactive">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold mb-1">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-background rounded-xl border px-6"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {filteredFaqs.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No results found for "{searchQuery}"
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Still need help */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card variant="gradient" className="bg-gradient-primary text-center p-12">
            <h2 className="font-display text-2xl font-bold text-primary-foreground mb-4">
              Still need help?
            </h2>
            <p className="text-primary-foreground/80 mb-6">
              Our support team is always ready to assist you.
            </p>
            <Button variant="glass" size="lg" asChild className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20">
              <Link to="/contact">Contact Support</Link>
            </Button>
          </Card>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Help;
