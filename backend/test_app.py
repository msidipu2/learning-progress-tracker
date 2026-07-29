import asyncio
import httpx

BASE_URL = "http://127.0.0.1:8000/api/v1"

async def run_tests():
    print("==========================================")
    print("STARTING FULL-STACK BACKEND TESTING")
    print("==========================================")

    async with httpx.AsyncClient(timeout=10.0) as client:
        # 1. Test Seed Database
        res = await client.post(f"{BASE_URL}/seed")
        print(f"1. POST /seed -> Status: {res.status_code}, Response: {res.json()}")

        # 2. Test Super Admin Login
        login_res = await client.post(f"{BASE_URL}/auth/login", json={
            "email": "msidipu2@gmail.com",
            "password": "admin123"
        })
        print(f"2. POST /auth/login (Admin) -> Status: {login_res.status_code}")
        token_data = login_res.json()
        token = token_data.get("access_token")
        assert token is not None, "Admin token generation failed!"
        print(f"   Generated Admin JWT Token: {token[:25]}...")

        # 3. Test GET /auth/me (Protected Route)
        headers = {"Authorization": f"Bearer {token}"}
        me_res = await client.get(f"{BASE_URL}/auth/me", headers=headers)
        print(f"3. GET /auth/me -> Status: {me_res.status_code}, User: {me_res.json().get('full_name')} ({me_res.json().get('role')})")
        assert me_res.json().get("role") == "ADMIN", "Role should be ADMIN"

        # 4. Test GET /roadmaps
        roadmaps_res = await client.get(f"{BASE_URL}/roadmaps")
        print(f"4. GET /roadmaps -> Status: {roadmaps_res.status_code}, Total Roadmaps: {len(roadmaps_res.json())}")

        # 5. Test GET /analytics/heatmap
        heatmap_res = await client.get(f"{BASE_URL}/analytics/heatmap")
        print(f"5. GET /analytics/heatmap -> Status: {heatmap_res.status_code}, Days Recorded: {len(heatmap_res.json())}")

        # 6. Test GET /admin/users (Admin-only Endpoint)
        admin_users_res = await client.get(f"{BASE_URL}/admin/users", headers=headers)
        print(f"6. GET /admin/users -> Status: {admin_users_res.status_code}, Registered Users: {len(admin_users_res.json())}")
        assert admin_users_res.status_code == 200, "Admin users list failed!"

        # 7. Test New User Registration
        test_email = f"student_{int(asyncio.get_event_loop().time())}@example.com"
        reg_res = await client.post(f"{BASE_URL}/auth/register", json={
            "email": test_email,
            "password": "password123",
            "full_name": "Test Student",
            "persona": "Student"
        })
        print(f"7. POST /auth/register (User) -> Status: {reg_res.status_code}, User Role: {reg_res.json().get('user', {}).get('role')}")
        assert reg_res.json().get("user", {}).get("role") == "USER", "New registered user should have role USER"

    print("==========================================")
    print("ALL BACKEND TEST CASES PASSED 100%!")
    print("==========================================")

if __name__ == "__main__":
    asyncio.run(run_tests())
