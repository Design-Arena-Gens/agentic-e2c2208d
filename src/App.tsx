import { useState } from 'react'
import { CheckCircle, XCircle, Play, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import './App.css'

function App() {
  const [testStatus, setTestStatus] = useState<'idle' | 'running' | 'passed' | 'failed'>('idle')
  const [testInput, setTestInput] = useState('')
  const [testResults, setTestResults] = useState<string[]>([])

  const runTest = () => {
    setTestStatus('running')
    setTestResults([])
    
    setTimeout(() => {
      const results = [
        'Initializing test environment...',
        'Loading test configuration...',
        'Running test suite...',
        `Input validation: ${testInput ? 'PASSED' : 'FAILED'}`,
        'Component rendering: PASSED',
        'State management: PASSED',
        'Event handling: PASSED',
      ]
      
      setTestResults(results)
      setTestStatus(testInput ? 'passed' : 'failed')
    }, 2000)
  }

  const resetTest = () => {
    setTestStatus('idle')
    setTestInput('')
    setTestResults([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Test Application</h1>
          <p className="text-lg text-gray-600">Interactive Testing Dashboard</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Test Configuration</CardTitle>
            <CardDescription>Configure and run your tests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="test-input">Test Input</Label>
              <Input
                id="test-input"
                placeholder="Enter test data..."
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                disabled={testStatus === 'running'}
              />
            </div>
            
            <div className="flex gap-4">
              <Button
                onClick={runTest}
                disabled={testStatus === 'running'}
                className="flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                {testStatus === 'running' ? 'Running...' : 'Run Test'}
              </Button>
              
              {testStatus !== 'idle' && (
                <Button
                  onClick={resetTest}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {testStatus !== 'idle' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Test Results
                {testStatus === 'passed' && <CheckCircle className="w-6 h-6 text-green-500" />}
                {testStatus === 'failed' && <XCircle className="w-6 h-6 text-red-500" />}
              </CardTitle>
              <CardDescription>
                Status: <span className={`font-semibold ${
                  testStatus === 'running' ? 'text-blue-600' :
                  testStatus === 'passed' ? 'text-green-600' :
                  'text-red-600'
                }`}>
                  {testStatus.toUpperCase()}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                {testResults.map((result, index) => (
                  <div key={index} className="animate-fadeIn">
                    {result}
                  </div>
                ))}
                {testStatus === 'running' && (
                  <div className="animate-pulse">Running tests...</div>
                )}
              </div>
              
              {testStatus !== 'running' && (
                <div className={`mt-4 p-4 rounded-lg ${
                  testStatus === 'passed' 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <p className={`font-semibold ${
                    testStatus === 'passed' ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {testStatus === 'passed' 
                      ? '✓ All tests passed successfully!' 
                      : '✗ Some tests failed. Please check the input and try again.'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App
