import 'package:get/get.dart';
import '../data/api_client.dart';
import '../routes/app_pages.dart';

class AuthController extends GetxController {
  AuthController(this.api);
  final ApiClient api;
  final user = Rxn<Map<String, dynamic>>();

  Future<void> login(String email, String password) async {
    final data = await api.post('/auth/login', {'email': email, 'password': password});
    api.token = data['token'];
    user.value = Map<String, dynamic>.from(data['user']);
    Get.offAllNamed(Routes.home);
  }

  Future<void> register(String name, String email, String password) async {
    final data = await api.post('/auth/register', {'name': name, 'email': email, 'password': password, 'role': 'USER'});
    api.token = data['token'];
    user.value = Map<String, dynamic>.from(data['user']);
    Get.offAllNamed(Routes.home);
  }
}

