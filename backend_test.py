import requests
import sys
import json
from datetime import datetime

class RestaurantAPITester:
    def __init__(self, base_url="https://medard-gastro.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.errors = []

    def run_test(self, name, method, endpoint, expected_status, data=None, check_content=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"   Status Code: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                
                # Additional content checks
                if check_content and response.status_code == 200:
                    try:
                        response_data = response.json()
                        if check_content(response_data):
                            print(f"   ✅ Content validation passed")
                        else:
                            print(f"   ⚠️  Content validation failed")
                            success = False
                    except Exception as e:
                        print(f"   ⚠️  Content validation error: {str(e)}")
                        success = False
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                self.errors.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                try:
                    error_content = response.text[:200]
                    print(f"   Error content: {error_content}")
                except:
                    pass

            return success, response.json() if success and response.content else {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.errors.append(f"{name}: Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            self.errors.append(f"{name}: Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.errors.append(f"{name}: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        def check_root_content(data):
            return "message" in data and "LUC-MEDARD" in data["message"]
        
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200,
            check_content=check_root_content
        )

    def test_restaurant_info(self):
        """Test restaurant information endpoint"""
        def check_restaurant_info(data):
            required_fields = ["name", "address", "phone", "hours"]
            return all(field in data for field in required_fields) and \
                   data["name"] == "LUC-MEDARD & SAVEUR" and \
                   "9 Rue Boucry, 75018 Paris" in data["address"] and \
                   isinstance(data["phone"], list) and \
                   len(data["phone"]) >= 2
        
        return self.run_test(
            "Restaurant Info",
            "GET",
            "restaurant-info",
            200,
            check_content=check_restaurant_info
        )

    def test_get_testimonials(self):
        """Test getting testimonials"""
        def check_testimonials(data):
            return isinstance(data, list)
        
        return self.run_test(
            "Get Testimonials",
            "GET",
            "testimonials",
            200,
            check_content=check_testimonials
        )

    def test_create_testimonial(self):
        """Test creating a new testimonial"""
        test_testimonial = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "title": "Client satisfait",
            "rating": 5,
            "comment": "Excellent restaurant franco-africain ! Les plats sont délicieux et authentiques."
        }
        
        def check_created_testimonial(data):
            return "id" in data and \
                   data["name"] == test_testimonial["name"] and \
                   data["rating"] == test_testimonial["rating"] and \
                   data["comment"] == test_testimonial["comment"]
        
        return self.run_test(
            "Create Testimonial",
            "POST",
            "testimonials",
            200,
            data=test_testimonial,
            check_content=check_created_testimonial
        )

    def test_get_menu(self):
        """Test getting menu items"""
        def check_menu(data):
            return isinstance(data, list)
        
        return self.run_test(
            "Get Menu",
            "GET",
            "menu",
            200,
            check_content=check_menu
        )

    def test_get_menu_by_category(self):
        """Test getting menu items by category"""
        def check_menu_category(data):
            return isinstance(data, list)
        
        return self.run_test(
            "Get Menu by Category (entrees)",
            "GET",
            "menu/entrees",
            200,
            check_content=check_menu_category
        )

    def test_create_contact_message(self):
        """Test creating a contact message"""
        test_contact = {
            "name": f"Test Contact {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "phone": "0123456789",
            "message": "Test message pour le restaurant"
        }
        
        def check_created_contact(data):
            return "id" in data and \
                   data["name"] == test_contact["name"] and \
                   data["email"] == test_contact["email"] and \
                   data["message"] == test_contact["message"]
        
        return self.run_test(
            "Create Contact Message",
            "POST",
            "contact",
            200,
            data=test_contact,
            check_content=check_created_contact
        )

def main():
    print("🍽️  Testing LUC-MEDARD & SAVEUR Restaurant API")
    print("=" * 60)
    
    tester = RestaurantAPITester()
    
    # Run all tests
    print("\n📡 Testing Backend API Endpoints...")
    
    tester.test_root_endpoint()
    tester.test_restaurant_info()
    tester.test_get_testimonials()
    tester.test_create_testimonial()
    tester.test_get_menu()
    tester.test_get_menu_by_category()
    tester.test_create_contact_message()
    
    # Print results
    print("\n" + "=" * 60)
    print(f"📊 BACKEND TEST RESULTS")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if tester.errors:
        print(f"\n❌ FAILED TESTS:")
        for error in tester.errors:
            print(f"   • {error}")
    else:
        print(f"\n✅ All backend tests passed!")
    
    print("=" * 60)
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())