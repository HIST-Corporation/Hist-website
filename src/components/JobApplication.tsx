import { useEffect, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, Globe, Clock, User, Phone, GraduationCap, FileText, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { openPositions } from "@/data/jobs";

const selectClass =
   "career-select flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pr-10 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/* A titled block of the form, e.g. "Personal Information" */
const FormSection = ({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) => (
   <div className="pt-8 first:pt-0">
      <div className="flex items-center gap-3 mb-5">
         <div className="p-2 rounded-lg bg-hist-blue/10 text-hist-blue">{icon}</div>
         <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">{children}</div>
   </div>
);

/* One label + input pair. Use wide to span both columns. */
const Field = ({
   label,
   htmlFor,
   required,
   wide,
   children,
}: {
   label: string;
   htmlFor: string;
   required?: boolean;
   wide?: boolean;
   children: ReactNode;
}) => (
   <div className={`space-y-2 ${wide ? "md:col-span-2" : ""}`}>
      <Label htmlFor={htmlFor} className="text-gray-700">
         {label}
         {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      {children}
   </div>
);

const JobApplication = () => {
   const { jobId } = useParams<{ jobId: string }>();
   const job = openPositions.find((j) => j.id === jobId);

   useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
   }, [jobId]);

   // Submission is not connected to a backend yet.
   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      toast("Online applications are not open yet", {
         description: "This form is not connected yet. Please check back soon.",
      });
   };

   return (
      <section className="pt-28 pb-16 bg-gray-50 min-h-screen">
         <div className="max-w-4xl mx-auto px-4">
            <Link to="/careers" className="mb-4 inline-flex items-center text-sm text-hist-blue hover:underline">
               <ArrowLeft className="w-4 h-4 mr-1" />
               Back to careers
            </Link>

            {/* Header */}
            <div className="mb-8">
               <h1 className="text-3xl font-bold text-gray-800 mb-2">Job Application Form</h1>
               {job ? (
                  <div className="flex flex-wrap items-center gap-2 text-gray-600">
                     <span className="font-medium text-gray-800">{job.title}</span>
                     <span className="inline-flex items-center text-xs px-2 py-1 bg-white border border-gray-200 rounded-full">
                        <Clock className="w-3 h-3 mr-1" /> {job.type}
                     </span>
                     <span className="inline-flex items-center text-xs px-2 py-1 bg-white border border-gray-200 rounded-full">
                        <Globe className="w-3 h-3 mr-1" /> {job.location}
                     </span>
                     <span className="inline-flex items-center text-xs px-2 py-1 bg-white border border-gray-200 rounded-full">
                        <Briefcase className="w-3 h-3 mr-1" /> {job.department}
                     </span>
                  </div>
               ) : (
                  <p className="text-gray-600">Fill in your details below to apply for a position at HIST.</p>
               )}
               <p className="text-sm text-gray-500 mt-3">
                  Fields marked with <span className="text-red-500">*</span> are required.
               </p>
            </div>

            <Card className="bg-white shadow-sm border border-gray-100">
               <CardContent className="p-6 sm:p-10">
                  <form onSubmit={handleSubmit} className="divide-y divide-gray-100 space-y-8">
                     {/* Position */}
                     <FormSection icon={<Briefcase className="w-5 h-5" />} title="Position">
                        <Field label="Position applying for" htmlFor="position" required>
                           <select id="position" name="position" required defaultValue={job?.id ?? ""} className={selectClass}>
                              <option value="" disabled>
                                 Select a position
                              </option>
                              {openPositions.map((p) => (
                                 <option key={p.id} value={p.id}>
                                    {p.title}
                                 </option>
                              ))}
                           </select>
                        </Field>
                        <Field label="Available to start from" htmlFor="startDate">
                           <Input id="startDate" name="startDate" type="date" />
                        </Field>
                        <Field label="Expected salary (NPR / month)" htmlFor="expectedSalary">
                           <Input id="expectedSalary" name="expectedSalary" type="number" min="0" placeholder="e.g. 60000" />
                        </Field>
                        <Field label="How did you hear about us?" htmlFor="source">
                           <select id="source" name="source" defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select an option
                              </option>
                              <option>Company website</option>
                              <option>LinkedIn</option>
                              <option>Facebook</option>
                              <option>Job portal</option>
                              <option>Friend or employee referral</option>
                              <option>Other</option>
                           </select>
                        </Field>
                     </FormSection>

                     {/* Personal Information */}
                     <FormSection icon={<User className="w-5 h-5" />} title="Personal Information">
                        <Field label="Full name" htmlFor="fullName" required>
                           <Input id="fullName" name="fullName" required placeholder="Your full name" />
                        </Field>
                        <Field label="Date of birth" htmlFor="dob" required>
                           <Input id="dob" name="dob" type="date" required />
                        </Field>
                        <Field label="Gender" htmlFor="gender" required>
                           <select id="gender" name="gender" required defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select gender
                              </option>
                              <option>Male</option>
                              <option>Female</option>
                              <option>Other</option>
                              <option>Prefer not to say</option>
                           </select>
                        </Field>
                        <Field label="Marital status" htmlFor="maritalStatus">
                           <select id="maritalStatus" name="maritalStatus" defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select status
                              </option>
                              <option>Single</option>
                              <option>Married</option>
                              <option>Other</option>
                           </select>
                        </Field>
                        <Field label="Nationality" htmlFor="nationality" required>
                           <Input id="nationality" name="nationality" required placeholder="e.g. Nepali" />
                        </Field>
                        <Field label="Father's / Guardian's name" htmlFor="guardianName">
                           <Input id="guardianName" name="guardianName" placeholder="Full name" />
                        </Field>
                     </FormSection>

                     {/* Contact Details */}
                     <FormSection icon={<Phone className="w-5 h-5" />} title="Contact Details">
                        <Field label="Email address" htmlFor="email" required>
                           <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                        </Field>
                        <Field label="Phone number" htmlFor="phone" required>
                           <Input id="phone" name="phone" type="tel" required placeholder="+977 98XXXXXXXX" />
                        </Field>
                        <Field label="Permanent address" htmlFor="permanentAddress" required>
                           <Input id="permanentAddress" name="permanentAddress" required placeholder="Street, city, district" />
                        </Field>
                        <Field label="Current address" htmlFor="currentAddress">
                           <Input id="currentAddress" name="currentAddress" placeholder="If different from permanent" />
                        </Field>
                        <Field label="LinkedIn profile" htmlFor="linkedin">
                           <Input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/in/..." />
                        </Field>
                        <Field label="Portfolio / GitHub / website" htmlFor="portfolio">
                           <Input id="portfolio" name="portfolio" type="url" placeholder="https://..." />
                        </Field>
                     </FormSection>

                     {/* Education */}
                     <FormSection icon={<GraduationCap className="w-5 h-5" />} title="Education">
                        <Field label="Highest qualification" htmlFor="qualification" required>
                           <select id="qualification" name="qualification" required defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select qualification
                              </option>
                              <option>SEE / SLC</option>
                              <option>+2 / Higher Secondary</option>
                              <option>Diploma</option>
                              <option>Bachelor's degree</option>
                              <option>Master's degree</option>
                              <option>PhD</option>
                           </select>
                        </Field>
                        <Field label="Field of study" htmlFor="fieldOfStudy">
                           <Input id="fieldOfStudy" name="fieldOfStudy" placeholder="e.g. Computer Science" />
                        </Field>
                        <Field label="College / University" htmlFor="institution" required>
                           <Input id="institution" name="institution" required placeholder="Institution name" />
                        </Field>
                        <Field label="Graduation year" htmlFor="graduationYear">
                           <Input id="graduationYear" name="graduationYear" type="number" min="1970" max="2035" placeholder="e.g. 2023" />
                        </Field>
                        <Field label="GPA / Percentage" htmlFor="gpa">
                           <Input id="gpa" name="gpa" placeholder="e.g. 3.6 or 78%" />
                        </Field>
                     </FormSection>

                     {/* Work Experience */}
                     <FormSection icon={<Briefcase className="w-5 h-5" />} title="Work Experience">
                        <Field label="Total experience" htmlFor="experience" required>
                           <select id="experience" name="experience" required defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select experience
                              </option>
                              <option>Fresher (no experience)</option>
                              <option>Less than 1 year</option>
                              <option>1–2 years</option>
                              <option>3–5 years</option>
                              <option>5+ years</option>
                           </select>
                        </Field>
                        <Field label="Current / last company" htmlFor="currentCompany">
                           <Input id="currentCompany" name="currentCompany" placeholder="Company name" />
                        </Field>
                        <Field label="Current / last job title" htmlFor="currentTitle">
                           <Input id="currentTitle" name="currentTitle" placeholder="e.g. Junior Developer" />
                        </Field>
                        <Field label="Notice period" htmlFor="noticePeriod">
                           <select id="noticePeriod" name="noticePeriod" defaultValue="" className={selectClass}>
                              <option value="" disabled>
                                 Select notice period
                              </option>
                              <option>Immediately available</option>
                              <option>2 weeks</option>
                              <option>1 month</option>
                              <option>2 months or more</option>
                           </select>
                        </Field>
                        <Field label="Key skills" htmlFor="skills" required wide>
                           <Input id="skills" name="skills" required placeholder="e.g. React, TypeScript, Figma, SQL" />
                        </Field>
                     </FormSection>

                     {/* Documents */}
                     <FormSection icon={<FileText className="w-5 h-5" />} title="Documents & Cover Letter">
                        <Field label="Upload CV / Resume (PDF or Word)" htmlFor="resume" required wide>
                           <label
                              htmlFor="resume"
                              className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-hist-blue hover:bg-hist-blue/5 transition-colors"
                           >
                              <Upload className="w-6 h-6 text-gray-400 mb-2" />
                              <span className="text-sm text-gray-600">Click to choose a file</span>
                              <span className="text-xs text-gray-400 mt-1">PDF, DOC or DOCX, up to 5 MB</span>
                              <input
                                 id="resume"
                                 name="resume"
                                 type="file"
                                 required
                                 accept=".pdf,.doc,.docx"
                                 className="mt-3 text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-hist-blue/10 file:text-hist-blue"
                              />
                           </label>
                        </Field>
                        <Field label="Cover letter" htmlFor="coverLetter" wide>
                           <Textarea
                              id="coverLetter"
                              name="coverLetter"
                              rows={6}
                              placeholder="Tell us why you're a great fit for this role..."
                           />
                        </Field>
                     </FormSection>

                     {/* Declaration + submit */}
                     <div className="pt-8">
                        <label className="flex items-start gap-3 text-sm text-gray-600 mb-6">
                           <input type="checkbox" required className="mt-1 h-4 w-4 accent-hist-blue" />
                           <span>
                              I confirm that the information provided in this application is true and complete to the best
                              of my knowledge<span className="text-red-500">*</span>.
                           </span>
                        </label>
                        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                           <Button asChild variant="outline">
                              <Link to="/careers">Cancel</Link>
                           </Button>
                           <Button type="submit" className="bg-hist-blue hover:bg-hist-blue-dark text-white px-8">
                              Submit Application
                           </Button>
                        </div>
                     </div>
                  </form>
               </CardContent>
            </Card>
         </div>
      </section>
   );
};

export default JobApplication;
