export type MovieType = 'movie' | 'series';

export type Movie = {
id: string;
title: string;
type: MovieType;
genre: string;
releaseYear: number;
creator: string;
rating: number;
description: string;
tags: string[];
isFavorite: boolean;
durationMinutes?: number;
seasonsCount?: number;
};