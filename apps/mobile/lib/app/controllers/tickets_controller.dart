import 'package:get/get.dart';
import '../data/api_client.dart';

class TicketsController extends GetxController {
  TicketsController(this.api);
  final ApiClient api;
  final tickets = <Map<String, dynamic>>[].obs;

  Future<void> buy(String eventId) async {
    await api.post('/tickets', {'eventId': eventId});
    await load();
  }

  Future<void> load() async {
    final data = await api.get('/tickets/me');
    tickets.assignAll(List<Map<String, dynamic>>.from(data['tickets']));
  }
}

