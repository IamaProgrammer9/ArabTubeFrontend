import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from './apiUrl';
import { Observable } from 'rxjs';
import { VideoContent } from '../pages/watch-video/watch-video';

@Injectable({
  providedIn: 'root',
})
export class HttpVideoService {
  constructor(private http: HttpClient) {}

  uploadVideo(data: FormData) {
    return this.http.post(`${apiUrl}/videos/upload`, data);
  }

  getVideos(amount: number) {
    return this.http.get(`${apiUrl}/videos/get?amount=${amount}`);
  }

  getVideoContent(id: number): Observable<{
    videoContent: VideoContent
  }> {
    return this.http.get<{videoContent: VideoContent}>(`${apiUrl}/videos/content/get?id=${id}`)
  }

  getSubscribedStatus(videoId: number) {
    return this.http.get<{subscribed: boolean}>(`${apiUrl}/videos/subscribed/get?videoId=${videoId}`);
  }

  subscribeToChannel(username: string) {
    return this.http.post(`${apiUrl}/videos/channels/subscribe`, { username: username });
  }

  getVideoImpression(videoId: number) {
    return this.http.get(`${apiUrl}/videos/impression/get?videoId=${videoId}`);
  }

  toggleVideoLike(videoId: number) {
    return this.http.post(`${apiUrl}/videos/impressions/like`, { videoId: videoId });
  }

  toggleVideoDislike(videoId: number) {
    return this.http.post(`${apiUrl}/videos/impressions/dislike`, { videoId: videoId });
  }
}
