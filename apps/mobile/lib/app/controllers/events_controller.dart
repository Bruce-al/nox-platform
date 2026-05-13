import 'package:get/get.dart';
import '../data/api_client.dart';

class EventsController extends GetxController {
  EventsController(this.api);
  final ApiClient api;
  final events = <Map<String, dynamic>>[].obs;
  final loading = false.obs;

  Future<void> load({String? city, String? category, String? date}) async {
    loading.value = true;
    final params = [if (city?.isNotEmpty ?? false) 'city=$city', if (category?.isNotEmpty ?? false) 'category=$category', if (date?.isNotEmpty ?? false) 'date=$date'].join('&');
    final data = await api.get('/events${params.isEmpty ? '' : '?$params'}');
    events.assignAll(List<Map<String, dynamic>>.from(data['events']));
    loading.value = false;
  }

  Future<void> bookmark(String eventId) => api.post('/bookmarks/$eventId', {});
}

