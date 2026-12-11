import type { Topic, TopicsData } from '../types/route';
import data from '../../data/topics.json';

const topicsData = data as TopicsData;

export const topicsCheckedAt = topicsData.checkedAt;
export const topics: Topic[] = topicsData.topics;

export function getTopic(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}
