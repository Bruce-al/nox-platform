import 'package:get/get.dart';
import '../controllers/auth_controller.dart';
import '../controllers/events_controller.dart';
import '../controllers/tickets_controller.dart';
import '../data/api_client.dart';

class AppBinding extends Bindings {
  @override
  void dependencies() {
    Get.put(ApiClient());
    Get.put(AuthController(Get.find()));
    Get.put(EventsController(Get.find()));
    Get.put(TicketsController(Get.find()));
  }
}

