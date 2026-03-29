import requests
import sys
import json
from datetime import datetime

class BazaBauAPITester:
    def __init__(self, base_url="https://hazepites-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "endpoint": endpoint,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "endpoint": endpoint,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_services_endpoint(self):
        """Test services endpoint"""
        return self.run_test(
            "Get Services",
            "GET", 
            "services",
            200
        )

    def test_references_endpoint(self):
        """Test references endpoint"""
        return self.run_test(
            "Get References",
            "GET",
            "references", 
            200
        )

    def test_quote_request_creation(self):
        """Test quote request creation"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+36 30 123 4567",
            "service_type": "new-build",
            "location": "Budapest",
            "project_description": "Test project description for automated testing",
            "budget_range": "10-30m",
            "timeline": "3-6-months"
        }
        
        return self.run_test(
            "Create Quote Request",
            "POST",
            "quote-request",
            200,
            data=test_data
        )

    def test_quote_requests_retrieval(self):
        """Test quote requests retrieval"""
        return self.run_test(
            "Get Quote Requests",
            "GET",
            "quote-requests",
            200
        )

    def test_contact_message_creation(self):
        """Test contact message creation"""
        test_data = {
            "name": "Test Contact",
            "email": "contact@example.com", 
            "message": "Test contact message for automated testing"
        }
        
        return self.run_test(
            "Create Contact Message",
            "POST",
            "contact",
            200,
            data=test_data
        )

    def test_form_validation(self):
        """Test form validation with missing required fields"""
        incomplete_data = {
            "name": "Test User"
            # Missing required fields
        }
        
        success, _ = self.run_test(
            "Quote Request Validation (Missing Fields)",
            "POST",
            "quote-request",
            422,  # Expecting validation error
            data=incomplete_data
        )
        return success

def main():
    print("🚀 Starting Báza-Bau API Tests...")
    print("=" * 50)
    
    tester = BazaBauAPITester()
    
    # Test all endpoints
    tester.test_root_endpoint()
    tester.test_services_endpoint()
    tester.test_references_endpoint()
    tester.test_quote_request_creation()
    tester.test_quote_requests_retrieval()
    tester.test_contact_message_creation()
    tester.test_form_validation()

    # Print summary
    print("\n" + "=" * 50)
    print(f"📊 Test Summary:")
    print(f"   Tests run: {tester.tests_run}")
    print(f"   Tests passed: {tester.tests_passed}")
    print(f"   Tests failed: {tester.tests_run - tester.tests_passed}")
    print(f"   Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ Failed Tests:")
        for test in tester.failed_tests:
            error_msg = test.get('error', f"Status {test.get('actual')} instead of {test.get('expected')}")
            print(f"   - {test['test']}: {error_msg}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())