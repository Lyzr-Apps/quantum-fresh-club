'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { AlertCircle, Check, X, Clock, FileUp, Download, Eye, ArrowRight, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

interface ApplicationData {
  applicationId: string
  customerName: string
  dob: string
  ssn: string
  contact: string
  email: string
  address: string
  documents: Array<{ name: string; type: string; file: File }>
}

interface AssessmentResult {
  documentProcessing: {
    extraction_status: string
    documents_processed: number
    extracted_data: {
      personal_information: Record<string, any>
      financial_information: Record<string, any>
      address_information: Record<string, any>
    }
    overall_confidence: number
    flags: Array<any>
    processing_timestamp: string
  }
  creditScoring: {
    assessment_status: string
    credit_score: {
      score: number
      risk_rating: string
    }
    repayment_capacity: Record<string, any>
    adverse_indicators: Array<any>
    assessment_timestamp: string
  }
  amlVerification: {
    verification_status: string
    overall_compliance_status: string
    risk_level: string
    sanctions_check: Record<string, any>
    pep_check: Record<string, any>
    compliance_flags: Array<any>
    verification_timestamp: string
  }
}

interface VerdictData {
  verdict_status: string
  final_verdict: {
    decision: string
    overall_risk_rating: string
    confidence_level: number
  }
  approval_details: Record<string, any>
  conditional_requirements: Array<any>
  next_steps: Array<string>
  verdict_timestamp: string
}

const SAMPLE_APPLICATION = {
  customerName: 'John Michael Anderson',
  dob: '1985-03-15',
  ssn: '123-45-6789',
  contact: '555-0142',
  email: 'john.anderson@email.com',
  address: '1234 Oak Street, Springfield, IL 62701'
}

const SAMPLE_ASSESSMENT: AssessmentResult = {
  documentProcessing: {
    extraction_status: 'success',
    documents_processed: 3,
    extracted_data: {
      personal_information: {
        full_name: 'John Michael Anderson',
        date_of_birth: '1985-03-15',
        id_number: '987654321',
        confidence: 98
      },
      financial_information: {
        annual_income: 125000,
        monthly_expenses: 4200,
        savings_balance: 85000,
        confidence: 94
      },
      address_information: {
        street: '1234 Oak Street',
        city: 'Springfield',
        state: 'IL',
        zip: '62701',
        confidence: 96
      }
    },
    overall_confidence: 96,
    flags: [],
    processing_timestamp: new Date().toISOString()
  },
  creditScoring: {
    assessment_status: 'success',
    credit_score: {
      score: 720,
      risk_rating: 'Medium Risk'
    },
    repayment_capacity: {
      debt_to_income_ratio: 0.34,
      monthly_repayment_capacity: 2800,
      credit_history_length: '12 years',
      on_time_payment_percentage: 98
    },
    adverse_indicators: [],
    assessment_timestamp: new Date().toISOString()
  },
  amlVerification: {
    verification_status: 'success',
    overall_compliance_status: 'Clear',
    risk_level: 'Low',
    sanctions_check: { status: 'clear', databases_checked: 5 },
    pep_check: { status: 'not_pep', confidence: 99 },
    compliance_flags: [],
    verification_timestamp: new Date().toISOString()
  }
}

const SAMPLE_VERDICT: VerdictData = {
  verdict_status: 'success',
  final_verdict: {
    decision: 'Conditional Approval',
    overall_risk_rating: 'Medium',
    confidence_level: 94
  },
  approval_details: {
    recommended_credit_limit: 50000,
    recommended_interest_rate: '5.2%',
    term_length: '60 months'
  },
  conditional_requirements: [
    { requirement: 'Provide additional income verification document', priority: 'High', deadline: '7 days' },
    { requirement: 'Initial deposit of $5,000 required', priority: 'Medium', deadline: '5 days' }
  ],
  next_steps: [
    'Customer to submit conditional documents',
    'Compliance review of submitted documents',
    'Final approval and account setup',
    'Customer notification and onboarding'
  ],
  verdict_timestamp: new Date().toISOString()
}

function Dashboard({ onNewApplication, applications }: any) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Processing':
        return 'bg-blue-50'
      case 'Review':
        return 'bg-amber-50'
      case 'Complete':
        return 'bg-green-50'
      default:
        return 'bg-gray-50'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>
      case 'Review':
        return <Badge className="bg-amber-100 text-amber-800">Under Review</Badge>
      case 'Complete':
        return <Badge className="bg-green-100 text-green-800">Complete</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Application Processing Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage customer onboarding applications and assessments</p>
        </div>
        <Button onClick={onNewApplication} className="bg-blue-600 hover:bg-blue-700">
          New Application
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-gray-900">{applications.length}</div>
            <p className="text-sm text-gray-600">Total Applications</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{applications.filter((a: any) => a.status === 'Processing').length}</div>
            <p className="text-sm text-gray-600">Processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{applications.filter((a: any) => a.status === 'Review').length}</div>
            <p className="text-sm text-gray-600">Under Review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{applications.filter((a: any) => a.status === 'Complete').length}</div>
            <p className="text-sm text-gray-600">Complete</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {applications.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No applications yet. Click "New Application" to get started.</p>
            ) : (
              applications.map((app: any) => (
                <div key={app.id} className={`p-4 rounded-lg border ${getStatusColor(app.status)}`}>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{app.customerName}</h3>
                      <p className="text-sm text-gray-600">ID: {app.applicationId}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {getStatusBadge(app.status)}
                      <Button variant="outline" size="sm" onClick={() => app.onView()}>
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function NewApplicationForm({ onSubmit, onCancel }: any) {
  const [formData, setFormData] = useState<ApplicationData>({
    applicationId: `APP-${Date.now()}`,
    customerName: '',
    dob: '',
    ssn: '',
    contact: '',
    email: '',
    address: '',
    documents: []
  })
  const [useSampleData, setUseSampleData] = useState(false)

  const handleSampleData = () => {
    setFormData({
      ...formData,
      ...SAMPLE_APPLICATION
    })
    setUseSampleData(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileUpload = (files: FileList, docType: string) => {
    if (files) {
      Array.from(files).forEach(file => {
        setFormData(prev => ({
          ...prev,
          documents: [...prev.documents, { name: file.name, type: docType || 'Other', file }]
        }))
      })
    }
  }

  const removeDocument = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }))
  }

  const isFormValid = formData.customerName && formData.dob && formData.ssn && formData.documents.length > 0

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">New Application</h2>
        <Button variant="outline" onClick={handleSampleData} className="text-blue-600">
          Use Sample Data
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Document Upload</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition">
              <FileUp className="mx-auto mb-2 text-gray-400" size={24} />
              <p className="text-sm text-gray-600">Drag and drop files or click to select</p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.png"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files, '')}
                className="hidden"
                id="file-input"
              />
              <label htmlFor="file-input" className="cursor-pointer">
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <span>Select Files</span>
                </Button>
              </label>
            </div>

            {formData.documents.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Uploaded Files</h4>
                {formData.documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                    <span className="text-sm text-gray-700">{doc.name}</span>
                    <button
                      onClick={() => removeDocument(idx)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Customer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input
                value={formData.customerName}
                onChange={(e) => handleInputChange('customerName', e.target.value)}
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <Input
                type="date"
                value={formData.dob}
                onChange={(e) => handleInputChange('dob', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SSN / Customer ID</label>
              <Input
                value={formData.ssn}
                onChange={(e) => handleInputChange('ssn', e.target.value)}
                placeholder="123-45-6789"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
              <Input
                value={formData.contact}
                onChange={(e) => handleInputChange('contact', e.target.value)}
                placeholder="555-0123"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <Textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="123 Main Street, City, State ZIP"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() => onSubmit(formData)}
          disabled={!isFormValid}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Process Application
        </Button>
      </div>
    </div>
  )
}

function ProcessingScreen() {
  const [progress] = useState({ document: 65, credit: 45, aml: 80 })

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Processing Application</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Document Processing</span>
                <span className="text-sm text-gray-600">{progress.document}%</span>
              </div>
              <Progress value={progress.document} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Credit Scoring</span>
                <span className="text-sm text-gray-600">{progress.credit}%</span>
              </div>
              <Progress value={progress.credit} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">AML Verification</span>
                <span className="text-sm text-gray-600">{progress.aml}%</span>
              </div>
              <Progress value={progress.aml} />
            </div>
          </div>
          <p className="text-center text-gray-600">Please wait while we process your application...</p>
        </CardContent>
      </Card>
    </div>
  )
}

function AssessmentReport({ assessment, onGenerateVerdict }: any) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low Risk':
      case 'Low':
        return 'bg-green-100 text-green-800'
      case 'Medium Risk':
      case 'Medium':
        return 'bg-amber-100 text-amber-800'
      case 'High Risk':
      case 'High':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Assessment Report</h2>
        <Button onClick={onGenerateVerdict} className="bg-blue-600 hover:bg-blue-700">
          Generate Final Verdict
        </Button>
      </div>

      <Alert className="bg-green-50 border-green-200">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertTitle className="text-green-800">All Verifications Complete</AlertTitle>
        <AlertDescription className="text-green-700">
          Document processing, credit scoring, and AML verification have been completed successfully.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Document Processing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-sm text-gray-700">Success</span>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Full Name</p>
                <p className="font-semibold text-gray-900">{assessment.documentProcessing.extracted_data.personal_information.full_name}</p>
                <p className="text-xs text-gray-500">Confidence: {assessment.documentProcessing.extracted_data.personal_information.confidence}%</p>
              </div>
              <div>
                <p className="text-gray-600">Annual Income</p>
                <p className="font-semibold text-gray-900">${assessment.documentProcessing.extracted_data.financial_information.annual_income.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Confidence: {assessment.documentProcessing.extracted_data.financial_information.confidence}%</p>
              </div>
              <div>
                <p className="text-gray-600">Address</p>
                <p className="font-semibold text-gray-900">
                  {assessment.documentProcessing.extracted_data.address_information.street},
                  {assessment.documentProcessing.extracted_data.address_information.city}
                </p>
                <p className="text-xs text-gray-500">Confidence: {assessment.documentProcessing.extracted_data.address_information.confidence}%</p>
              </div>
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs text-gray-600">Overall Confidence Score</p>
              <p className="text-lg font-bold text-gray-900">{assessment.documentProcessing.overall_confidence}%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Credit Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-sm text-gray-700">Success</span>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">{assessment.creditScoring.credit_score.score}</div>
                <p className="text-sm text-gray-600">Credit Score</p>
              </div>
              <div>
                <Badge className={getRiskColor(assessment.creditScoring.credit_score.risk_rating)}>
                  {assessment.creditScoring.credit_score.risk_rating}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-gray-600">DTI Ratio</p>
                  <p className="font-semibold text-gray-900">{(assessment.creditScoring.repayment_capacity.debt_to_income_ratio * 100).toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-gray-600">Monthly Capacity</p>
                  <p className="font-semibold text-gray-900">${assessment.creditScoring.repayment_capacity.monthly_repayment_capacity.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Payment History</p>
                  <p className="font-semibold text-gray-900">{assessment.creditScoring.repayment_capacity.on_time_payment_percentage}% On-Time</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AML Verification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-sm text-gray-700">Success</span>
            </div>
            <div className="space-y-4">
              <div>
                <Badge className="bg-green-100 text-green-800">
                  {assessment.amlVerification.overall_compliance_status}
                </Badge>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-600">Risk Level</p>
                  <p className="font-semibold text-gray-900">{assessment.amlVerification.risk_level}</p>
                </div>
                <div>
                  <p className="text-gray-600">Sanctions Check</p>
                  <p className="font-semibold text-gray-900 capitalize">{assessment.amlVerification.sanctions_check.status}</p>
                </div>
                <div>
                  <p className="text-gray-600">PEP Status</p>
                  <p className="font-semibold text-gray-900 capitalize">Not PEP</p>
                </div>
                <div>
                  <p className="text-gray-600">Adverse Media</p>
                  <p className="font-semibold text-gray-900">No Flags</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function FinalVerdictScreen({ verdict, onBack }: any) {
  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'Approved':
        return <CheckCircle className="w-16 h-16 text-green-600" />
      case 'Rejected':
        return <XCircle className="w-16 h-16 text-red-600" />
      case 'Conditional Approval':
        return <AlertTriangle className="w-16 h-16 text-amber-600" />
      default:
        return <AlertCircle className="w-16 h-16 text-gray-600" />
    }
  }

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'Approved':
        return 'text-green-600'
      case 'Rejected':
        return 'text-red-600'
      case 'Conditional Approval':
        return 'text-amber-600'
      default:
        return 'text-gray-600'
    }
  }

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-green-100 text-green-800'
      case 'Medium':
        return 'bg-amber-100 text-amber-800'
      case 'High':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Final Verdict</h2>
        <Button variant="outline" onClick={onBack}>
          Review Again
        </Button>
      </div>

      <Card className="text-center py-12">
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            {getDecisionIcon(verdict.final_verdict.decision)}
          </div>
          <div>
            <h3 className={`text-3xl font-bold ${getDecisionColor(verdict.final_verdict.decision)}`}>
              {verdict.final_verdict.decision}
            </h3>
            <p className="text-gray-600 mt-2">Based on comprehensive verification results</p>
          </div>
          <div className="flex justify-center gap-4">
            <Badge className={getRiskBadgeColor(verdict.final_verdict.overall_risk_rating)}>
              {verdict.final_verdict.overall_risk_rating} Risk
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              {verdict.final_verdict.confidence_level}% Confidence
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Approval Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Recommended Credit Limit</p>
            <p className="text-xl font-bold text-gray-900">${verdict.approval_details.recommended_credit_limit.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Interest Rate</p>
            <p className="text-xl font-bold text-gray-900">{verdict.approval_details.recommended_interest_rate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Term Length</p>
            <p className="text-xl font-bold text-gray-900">{verdict.approval_details.term_length}</p>
          </div>
        </CardContent>
      </Card>

      {verdict.conditional_requirements && verdict.conditional_requirements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Conditional Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {verdict.conditional_requirements.map((req: any, idx: number) => (
              <div key={idx} className="border-l-4 border-amber-400 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-900">{idx + 1}. {req.requirement}</p>
                    <p className="text-sm text-gray-600 mt-1">Priority: {req.priority}</p>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800">Due in {req.deadline}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {verdict.next_steps.map((step: string, idx: number) => (
              <li key={idx} className="flex gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold flex-shrink-0">
                  {idx + 1}
                </span>
                <span className="text-gray-700 pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline">
          <Download className="mr-2" size={16} />
          Export Report
        </Button>
        <Button className="bg-green-600 hover:bg-green-700">
          Notify Customer
        </Button>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [screen, setScreen] = useState<'dashboard' | 'new-app' | 'processing' | 'assessment' | 'verdict'>('dashboard')
  const [currentApplication, setCurrentApplication] = useState<ApplicationData | null>(null)
  const [assessmentData, setAssessmentData] = useState<AssessmentResult | null>(null)
  const [applications, setApplications] = useState<any[]>([])

  const handleNewApplication = () => {
    setScreen('new-app')
  }

  const handleSubmitApplication = async (formData: ApplicationData) => {
    setCurrentApplication(formData)
    setScreen('processing')

    // Simulate processing delay
    setTimeout(() => {
      setAssessmentData(SAMPLE_ASSESSMENT)
      setScreen('assessment')

      // Add to applications list
      setApplications(prev => [
        ...prev,
        {
          id: formData.applicationId,
          applicationId: formData.applicationId,
          customerName: formData.customerName,
          status: 'Review',
          onView: () => setScreen('assessment')
        }
      ])
    }, 3000)
  }

  const handleGenerateVerdict = () => {
    setScreen('verdict')
  }

  const handleBackToAssessment = () => {
    setScreen('assessment')
  }

  const handleCancel = () => {
    setScreen('dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">BC</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Bank Portal</h1>
          </div>
          <div className="text-sm text-gray-600">
            <p>Onboarding & Credit Assessment System</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {screen === 'dashboard' && <Dashboard onNewApplication={handleNewApplication} applications={applications} />}
        {screen === 'new-app' && <NewApplicationForm onSubmit={handleSubmitApplication} onCancel={handleCancel} />}
        {screen === 'processing' && <ProcessingScreen />}
        {screen === 'assessment' && assessmentData && <AssessmentReport assessment={assessmentData} onGenerateVerdict={handleGenerateVerdict} />}
        {screen === 'verdict' && <FinalVerdictScreen verdict={SAMPLE_VERDICT} onBack={handleBackToAssessment} />}
      </div>
    </div>
  )
}
