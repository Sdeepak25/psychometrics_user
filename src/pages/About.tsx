import PublicLayout from "@/components/layout/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, Zap } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We believe every student deserves access to powerful analytics to achieve their academic goals.",
  },
  {
    icon: Users,
    title: "Student-First",
    description: "Everything we build starts with understanding what students need to succeed.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every feature, ensuring accuracy and reliability.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We continuously innovate to provide cutting-edge tools for exam preparation.",
  },
];

const About = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">ExamExpress</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to revolutionize exam preparation through data-driven insights 
              and personalized analytics that help students achieve their full potential.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  ExamExpress was born from a simple observation: students spend countless hours 
                  preparing for exams, but often lack the tools to understand their true strengths 
                  and weaknesses.
                </p>
                <p>
                  Founded in 2024, we set out to create a platform that transforms raw exam data 
                  into actionable insights. Our team of educators, data scientists, and engineers 
                  work together to build tools that make a real difference in students' lives.
                </p>
                <p>
                  Today, ExamExpress helps thousands of students across India prepare for competitive 
                  exams like NEET, JEE, and more. We're proud to be part of their success stories.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card variant="elevated" className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold font-display text-primary">10K+</p>
                    <p className="text-sm text-muted-foreground">Active Students</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold font-display text-accent">50K+</p>
                    <p className="text-sm text-muted-foreground">Tests Analyzed</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold font-display text-primary">23%</p>
                    <p className="text-sm text-muted-foreground">Avg. Improvement</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-4xl font-bold font-display text-accent">4.8/5</p>
                    <p className="text-sm text-muted-foreground">User Rating</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at ExamExpress.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} variant="interactive">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default About;
