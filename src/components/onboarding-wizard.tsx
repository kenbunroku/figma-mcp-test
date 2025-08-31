"use client";

import { useState, useCallback } from "react";
import ReactConfetti from "react-confetti";
import { useDebouncedCallback } from "use-debounce";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Email validation regex
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Function to test if an email is valid
function isValidEmail(email: string) {
  return emailRegex.test(email);
}

export function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "''",
    lastName: "''",
    email: "''",
    companyName: "''",
    companySize: "''",
    industry: "''",
    primaryUse: "''",
  });
  const [emailValid, setEmailValid] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  const debouncedSetFormData = useDebouncedCallback(
    (name: string, value: string) => {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));

      // Email validation
      if (name === "'email'") {
        setEmailValid(isValidEmail(value));
      }
    },
    300 // debounce delay in ms
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Update the input value immediately for responsiveness
    e.target.value = value;
    // Debounce the state update
    debouncedSetFormData(name, value);
  };

  const handleSelectChange = (name: string) => (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = useCallback(() => {
    console.log("'Form submitted:'", formData);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000); // Hide confetti after 5 seconds
  }, [formData]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold">
              Hey{formData.firstName ? `, ${formData.firstName}` : "''"}!
            </h2>
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Enter your first name"
                defaultValue={formData.firstName}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Enter your last name"
                defaultValue={formData.lastName}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                defaultValue={formData.email}
                onChange={handleInputChange}
                className={!emailValid ? "'border-red-500'" : "''"}
              />
              {!emailValid && (
                <p className="text-red-500 text-sm mt-1">
                  Please enter a valid email address.
                </p>
              )}
            </div>
          </CardContent>
        );
      case 2:
        return (
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                name="companyName"
                placeholder="Enter your company name"
                defaultValue={formData.companyName}
                onChange={handleInputChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companySize">Company Size</Label>
              <Select
                name="companySize"
                onValueChange={handleSelectChange("'companySize'")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select company size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-10">1-10 employees</SelectItem>
                  <SelectItem value="11-50">11-50 employees</SelectItem>
                  <SelectItem value="51-200">51-200 employees</SelectItem>
                  <SelectItem value="201-500">201-500 employees</SelectItem>
                  <SelectItem value="501+">501+ employees</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select
                name="industry"
                onValueChange={handleSelectChange("'industry'")}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        );
      case 3:
        return (
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Primary use of our SaaS product</Label>
              <RadioGroup
                name="primaryUse"
                value={formData.primaryUse}
                onValueChange={handleSelectChange("'primaryUse'")}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="personal" id="personal" />
                  <Label htmlFor="personal">Personal use</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="small-team" id="small-team" />
                  <Label htmlFor="small-team">Small team</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="enterprise" id="enterprise" />
                  <Label htmlFor="enterprise">Enterprise</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {showConfetti && <ReactConfetti />}
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>SaaS Onboarding</CardTitle>
          <CardDescription>Step {step} of 3</CardDescription>
        </CardHeader>
        {renderStep()}
        <CardFooter className="flex justify-between">
          <Button onClick={prevStep} disabled={step === 1}>
            Previous
          </Button>
          {step < 3 ? (
            <Button onClick={nextStep} disabled={step === 1 && !emailValid}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit}>Submit</Button>
          )}
        </CardFooter>
      </Card>
    </>
  );
}
