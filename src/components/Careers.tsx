import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, ArrowRight, Globe, Briefcase, Layers, Code, Server, BarChart2, Check, ChevronsRight, Users, HeartPulse, CalendarDays, Box } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { NoJobsDialog } from "@/components/NoJobsDialog";
import { openPositions } from "@/data/jobs";

export function CareersSection() {
   const jobCategories = [
      { name: "Engineering", icon: <Code className="w-5 h-5" />, count: 24 },
      { name: "Product", icon: <Layers className="w-5 h-5" />, count: 12 },
      { name: "Data Science", icon: <BarChart2 className="w-5 h-5" />, count: 8 },
      { name: "Infrastructure", icon: <Server className="w-5 h-5" />, count: 15 },
   ];

   // Jobs that are open: their "Apply Now" goes to the application form as before.
   // Every other job's "Apply Now" shows the "No Jobs Available" popup.
   // To open another job later, add its id here (ids are in src/data/jobs.ts).
   const OPEN_JOB_IDS = ["frontend-developer"];
   const [noJobsOpen, setNoJobsOpen] = useState(false);

   return (
      <section className="py-20 bg-gray-50">
         <div className="container mx-auto px-4">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-gray-800 mb-3">Join Our Team</h2>
               <p className="text-gray-600 max-w-2xl mx-auto">
                  We're building the future of work. Come help us create products that millions love to use every day.
               </p>
            </div>

            {/* Search and Filter */}
            <div className="mb-12">
               <Card className="bg-white shadow-sm border border-gray-100">
                  <CardContent className="p-6">
                     <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Search className="h-5 w-5 text-gray-400" />
                           </div>
                           <Input placeholder="Search jobs..." className="pl-10 w-full" />
                        </div>
                        <div className="flex-1 relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Briefcase className="h-5 w-5 text-gray-400" />
                           </div>
                           <Input placeholder="All Departments" className="pl-10 w-full" />
                        </div>
                        <div className="flex-1 relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Globe className="h-5 w-5 text-gray-400" />
                           </div>
                           <Input placeholder="All Locations" className="pl-10 w-full" />
                        </div>
                        <Button className="bg-hist-blue hover:bg-hist-blue-dark text-white">Search Jobs</Button>
                     </div>
                  </CardContent>
               </Card>
            </div>

            {/* Job Categories */}
            <div className="mb-16">
               <h3 className="text-xl font-semibold text-gray-800 mb-6">Explore by Category</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {jobCategories.map((category) => (
                     <Card key={category.name} className="hover:shadow-md transition-shadow border border-gray-100">
                        <CardContent className="p-6">
                           <div className="flex items-center space-x-4">
                              <div className="p-3 rounded-lg bg-hist-blue/10 text-hist-blue">{category.icon}</div>
                              <div>
                                 <h4 className="font-medium text-gray-800">{category.name}</h4>
                                 <p className="text-sm text-gray-500">{category.count} open positions</p>
                              </div>
                           </div>
                        </CardContent>
                     </Card>
                  ))}
               </div>
            </div>

            {/* Open Positions */}
            <div>
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800">Open Positions</h3>
                  <Button variant="outline" className="text-hist-blue border-hist-blue">
                     View all positions
                  </Button>
               </div>

               <div className="space-y-4">
                  {openPositions.map((job) => (
                     <Card key={job.id} className="hover:shadow-md transition-shadow border border-gray-100">
                        <CardContent className="p-6">
                           <div className="flex flex-col md:flex-row md:items-center justify-between">
                              <div className="mb-4 md:mb-0">
                                 <h4 className="font-medium text-lg text-gray-800">{job.title}</h4>
                                 <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                       {job.type}
                                    </span>
                                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                       {job.location}
                                    </span>
                                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                       {job.department}
                                    </span>
                                 </div>
                              </div>
                              {OPEN_JOB_IDS.includes(job.id) ? (
                                 <Button asChild variant="outline" className="text-hist-blue border-hist-blue group">
                                    <Link to={`/careers/apply/${job.id}`}>
                                       Apply Now
                                       <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                 </Button>
                              ) : (
                                 <Button
                                    type="button"
                                    variant="outline"
                                    className="text-hist-blue border-hist-blue group"
                                    onClick={() => setNoJobsOpen(true)}
                                 >
                                    Apply Now
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                 </Button>
                              )}
                           </div>
                        </CardContent>
                     </Card>
                  ))}
               </div>
            </div>

            {/* Culture Section */}
            <div className="mt-20">
               <Card className="overflow-hidden rounded-[2rem] border border-hist-blue-100 bg-gradient-to-br from-[#f5f7ff] via-white to-[#eef2ff] shadow-xl shadow-hist-blue-900/10">
                  <div className="grid md:grid-cols-2">
                     <div className="p-8 sm:p-10 lg:p-12">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-hist-blue-100 px-4 py-2 text-sm font-semibold text-hist-blue-800">
                           <ChevronsRight className="h-5 w-5" /> Our Culture
                        </div>
                        <h3 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                           Grow. Collaborate. <span className="text-hist-blue-600">Innovate.</span>
                        </h3>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                           At our company, we believe in fostering innovation, collaboration, and continuous learning. We value diversity and create an environment where everyone can thrive.
                        </p>
                        <ul className="mt-6 space-y-3">
                           {["Flexible work arrangements", "Competitive compensation", "Professional development"].map((item) => (
                              <li key={item} className="flex items-center gap-3 text-slate-700">
                                 <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-hist-blue-600 text-white">
                                    <Check className="h-4 w-4" />
                                 </span>
                                 {item}
                              </li>
                           ))}
                        </ul>
                     </div>
                     <div className="flex items-center bg-gradient-to-br from-hist-blue-50/80 to-indigo-100/70 p-6 sm:p-10">
                        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                           {[
                              { title: "Team Retreats", description: "Relax, recharge, and bond with your team.", icon: Users },
                              { title: "Health Benefits", description: "Your well-being matters here.", icon: HeartPulse },
                              { title: "Parental Leave", description: "Balance work and family with confidence.", icon: CalendarDays },
                              { title: "Stock Options", description: "Share in our success.", icon: Box },
                           ].map(({ title, description, icon: CultureIcon }) => (
                              <div key={title} className="flex min-h-32 items-center gap-4 rounded-2xl border border-white/80 bg-white/90 p-5 shadow-md shadow-hist-blue-900/5 transition hover:-translate-y-1 hover:shadow-lg">
                                 <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-hist-blue-100 text-hist-blue-700">
                                    <CultureIcon className="h-7 w-7" />
                                 </span>
                                 <span>
                                    <span className="block font-bold text-slate-900">{title}</span>
                                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{description}</span>
                                 </span>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </Card>
            </div>
         </div>

         <NoJobsDialog open={noJobsOpen} onOpenChange={setNoJobsOpen} />
      </section>
   );
}
